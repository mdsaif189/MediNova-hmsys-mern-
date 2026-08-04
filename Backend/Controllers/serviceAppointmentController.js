import ServiceAppointment from "../Models/serviceAppointment.js";
import mongoose from "mongoose";
import Service from "../Models/service.js";
import Stripe from "stripe";
import { getAuth } from "@clerk/express";
import dotenv from "dotenv";
import { sendAppointmentConfirmation } from "../utils/Nodemailer.js";

dotenv.config();

const stripeKey = process.env.STRIPE_SECRET_KEY || null;
const stripe = stripeKey
  ? new Stripe(stripeKey, { apiVersion: "2022-11-15" })
  : null;

// HELPER FUNCTIONS

export const safeNumber = (val) => {
  if (val === undefined || val === null || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
};

export function parseTimeString(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const t = timeStr.trim();

  const m = t.match(/^([0-9]{1,2})(?::([0-9]{2}))?\s*(AM|PM|am|pm)?$/);
  if (!m) return null;

  let hh = parseInt(m[1], 10);
  let mm = m[2] ? parseInt(m[2], 10) : 0;
  let ampm = (m[3] || "").toUpperCase();

  if (Number.isNaN(hh) || Number.isNaN(mm) || mm < 0 || mm > 59) return null;

  if (ampm) {
    if (hh === 0) hh = 12;
    if (hh < 1 || hh > 12) return null;
    return { hour: hh, minute: mm, ampm };
  }

  if (hh < 0 || hh > 23) return null;
  if (hh === 0) return { hour: 12, minute: mm, ampm: "AM" };
  if (hh === 12) return { hour: 12, minute: mm, ampm: "PM" };
  if (hh > 12) return { hour: hh - 12, minute: mm, ampm: "PM" };
  return { hour: hh, minute: mm, ampm: "AM" };
}

export const buildFrontendBase = (req) => {
  const env = process.env.FRONTEND_URL;
  if (env) return env.replace(/\/$/, "");

  const origin = req.get("origin");
  if (origin) return origin.replace(/\/$/, "");

  const referer = req.get("referer");
  if (referer) {
    try {
      const url = new URL(referer);
      return url.origin;
    } catch (e) {
      return null;
    }
  }
  return null;
};

export function resolveClerkUserId(req) {
  try {
    const auth = req.auth || {};
    const candidate =
      auth?.userId || auth?.user_id || auth?.user?.id || req.user?.id || null;
    if (candidate) return candidate;
    try {
      const serverAuth = getAuth ? getAuth(req) : null;
      return serverAuth?.userId || null;
    } catch (e) {
      return null;
    }
  } catch (e) {
    return null;
  }
}

// ==========================================
// CONTROLLERS
// ==========================================

/// 1. CREATE SERVICE APPOINTMENT
export const createServiceAppointment = async (req, res) => {
  try {
    const body = req.body || {};
    const clerkUserId = resolveClerkUserId(req);
    if (!clerkUserId) {
      return res.status(401).json({
        success: false,
        message: "Authentication is required to create a service Appointment",
      });
    }

    const {
      serviceId,
      serviceName: serviceNameFromBody,
      patientName,
      mobile,
      age,
      gender,
      date,
      time,
      hour,
      minute,
      ampm,
      paymentMethod = "Online",
      amount: amountFromBody,
      fees: feesFromBody,
      email,
      meta = {},
      notes = "",
      serviceImageUrl: serviceImageUrlFromBody,
      serviceImagePublicId: serviceImagePublicIdFromBody,
    } = body;

    if (!serviceId)
      return res
        .status(400)
        .json({ success: false, message: "serviceId is required" });
    if (!patientName || !String(patientName).trim())
      return res
        .status(400)
        .json({ success: false, message: "patientName is required" });
    if (!mobile || !String(mobile).trim())
      return res
        .status(400)
        .json({ success: false, message: "mobile is required" });
    if (!date || !String(date).trim())
      return res
        .status(400)
        .json({ success: false, message: "date is required (YYYY-MM-DD)" });

    const numericAmount = safeNumber(amountFromBody ?? feesFromBody ?? 0);
    if (numericAmount === null || numericAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "amount/fees must be a valid number",
      });
    }

    let finalHour = hour !== undefined ? safeNumber(hour) : null;
    let finalMinute = minute !== undefined ? safeNumber(minute) : null;
    let finalAmpm = ampm || null;

    if (time && finalHour === null) {
      const parsed = parseTimeString(time);
      if (!parsed)
        return res
          .status(400)
          .json({ success: false, message: "time string couldn't be parsed" });
      finalHour = parsed.hour;
      finalMinute = parsed.minute;
      finalAmpm = parsed.ampm;
    }
    if (
      finalHour === null ||
      finalMinute === null ||
      (finalAmpm !== "AM" && finalAmpm !== "PM")
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Time missing or invalid — provide time string or hour, minute and ampm.",
      });
    }

    try {
      const existing = await ServiceAppointment.findOne({
        serviceId: String(serviceId),
        createdBy: clerkUserId,
        date: String(date),
        hour: Number(finalHour),
        minute: Number(finalMinute),
        ampm: finalAmpm,
        status: { $ne: "Canceled" },
      }).lean();

      if (existing) {
        return res.status(409).json({
          success: false,
          message:
            "You already have a booking for this service at the selected date and time.",
        });
      }
    } catch (chkErr) {
      console.warn("Duplicate booking check failed:", chkErr);
    }

    let svc = null;
    try {
      svc = await Service.findById(serviceId).lean();
    } catch (e) {
      console.warn("Service lookup failed:", e?.message || e);
    }

    let resolvedServiceName =
      serviceNameFromBody || svc?.name || svc?.title || "Service";

    const svcImageUrlFromDB = String(
      svc?.imageUrl ||
        svc?.image ||
        svc?.image?.url ||
        svc?.profileImage?.url ||
        "",
    ).trim();
    const svcImagePublicIdFromDB = String(
      svc?.imagePublicId ||
        svc?.image?.publicId ||
        svc?.profileImage?.publicId ||
        "",
    ).trim();

    const finalServiceImageUrl = svcImageUrlFromDB.length
      ? svcImageUrlFromDB
      : String(serviceImageUrlFromBody || "").trim();
    const finalServiceImagePublicId = svcImagePublicIdFromDB.length
      ? svcImagePublicIdFromDB
      : String(serviceImagePublicIdFromBody || "").trim();

    const base = {
      serviceId,
      serviceName: resolvedServiceName,
      serviceImage: {
        url: finalServiceImageUrl,
        publicId: finalServiceImagePublicId,
      },
      patientName: String(patientName).trim(),
      mobile: String(mobile).trim(),
      email: email ? String(email).trim().toLowerCase() : "",
      age: age ? Number(age) : undefined,
      gender: gender || "",
      date: String(date),
      hour: Number(finalHour),
      minute: Number(finalMinute),
      ampm: finalAmpm,
      fees: numericAmount,
      createdBy: clerkUserId,
      notes: notes || "",
    };

    // Free Appointment Path
    if (numericAmount === 0) {
      const created = await ServiceAppointment.create({
        ...base,
        status: "Confirmed",
        payment: {
          method: "Cash",
          status: "Paid",
          amount: 0,
          paidAt: new Date(),
        },
      });

      // ⚡ FIX: Removed "await" to process this email in the background asynchronously
      if (email && String(email).trim()) {
        sendAppointmentConfirmation(email, created).catch((mailErr) => {
          console.error(
            "Nodemailer failed for free service appointment in background:",
            mailErr,
          );
        });
      }

      return res.status(201).json({ success: true, appointment: created });
    }

    // Cash Appointment Path
    if (paymentMethod === "Cash") {
      const created = await ServiceAppointment.create({
        ...base,
        status: "Pending",
        payment: {
          method: "Cash",
          status: "Pending",
          amount: numericAmount,
          meta,
        },
      });

      // ⚡ FIX: Removed "await" to process this email in the background asynchronously
      if (email && String(email).trim()) {
        sendAppointmentConfirmation(email, created).catch((mailErr) => {
          console.error(
            "Nodemailer failed for cash pending service appointment in background:",
            mailErr,
          );
        });
      }

      return res
        .status(201)
        .json({ success: true, appointment: created, checkoutUrl: null });
    }

    if (!stripe)
      return res
        .status(500)
        .json({ success: false, message: "Stripe not configured on server" });

    const frontendBase = buildFrontendBase(req);
    if (!frontendBase) {
      return res.status(500).json({
        success: false,
        message:
          "Frontend base URL not available. Set FRONTEND_URL or provide Origin header.",
      });
    }

    const successUrl = `${frontendBase}/service-appointment/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${frontendBase}/service-appointment/cancel`;

    let session;
    try {
      session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        customer_email: email ? String(email) : undefined,
        line_items: [
          {
            price_data: {
              currency: "inr",
              product_data: {
                name: `Service: ${String(resolvedServiceName).slice(0, 60)}`,
                description: `Appointment on ${base.date} ${base.hour}:${String(base.minute).padStart(2, "0")} ${base.ampm}`,
              },
              unit_amount: Math.round(numericAmount * 100),
            },
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          serviceId: String(serviceId),
          serviceName: String(resolvedServiceName).slice(0, 200),
          patientName: base.patientName,
          mobile: base.mobile,
          clerkUserId: base.createdBy || "",
          serviceImageUrl: finalServiceImageUrl
            ? String(finalServiceImageUrl).slice(0, 200)
            : "",
          patientEmail: email ? String(email).trim() : "",
        },
      });
    } catch (stripeErr) {
      console.error("Stripe create session error:", stripeErr);
      const message =
        stripeErr?.raw?.message || stripeErr?.message || "Stripe error";
      return res.status(502).json({
        success: false,
        message: `Payment provider error: ${message}`,
      });
    }

    try {
      const created = await ServiceAppointment.create({
        ...base,
        status: "Pending",
        payment: {
          method: "Online",
          status: "Pending",
          amount: numericAmount,
          sessionId: session.id || "",
        },
      });

      return res.status(201).json({
        success: true,
        appointment: created,
        checkoutUrl: session.url || null,
      });
    } catch (dbErr) {
      console.error(
        "DB error saving service appointment after stripe session:",
        dbErr,
      );
      return res.status(500).json({
        success: false,
        message: "Failed to create appointment record",
      });
    }
  } catch (err) {
    console.error("createServiceAppointment unexpected:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// 2. CONFIRM SERVICE PAYMENT
export const confirmServicePayment = async (req, res) => {
  const session_id = req.query.session_id || req.query.session_Id;

  try {
    if (!session_id)
      return res
        .status(400)
        .json({ success: false, message: "Session id is required" });
    if (!stripe)
      return res
        .status(500)
        .json({ success: false, message: "Stripe is not configured" });

    let session;
    try {
      session = await stripe.checkout.sessions.retrieve(session_id);
    } catch (err) {
      console.error("Stripe session retrieval error:", err);
      return res
        .status(404)
        .json({ success: false, message: "Stripe session not found" });
    }

    if (!session || session.payment_status !== "paid") {
      return res
        .status(400)
        .json({ success: false, message: "Payment not completed" });
    }

    // A. Primary Lookup
    let appt = await ServiceAppointment.findOneAndUpdate(
      { "payment.sessionId": session_id },
      {
        $set: {
          "payment.status": "Paid",
          "payment.providerId": session.payment_intent || "",
          "payment.paidAt": new Date(),
          status: "Confirmed",
        },
      },
      { new: true },
    );

    // B. Contextual Fallback
    if (!appt) {
      const meta = session.metadata || {};
      if (meta.clerkUserId && meta.mobile && meta.serviceId) {
        appt = await ServiceAppointment.findOneAndUpdate(
          {
            createdBy: meta.clerkUserId,
            mobile: meta.mobile,
            serviceId: meta.serviceId,
            status: "Pending",
          },
          {
            $set: {
              "payment.status": "Paid",
              "payment.providerId": session.payment_intent || "",
              "payment.paidAt": new Date(),
              "payment.sessionId": session_id,
              status: "Confirmed",
            },
          },
          { new: true },
        );
      }
    }

    if (!appt)
      return res
        .status(404)
        .json({ success: false, message: "Service appointment not found" });

    // Email Dispatch
    const targetEmail =
      appt.email || session.customer_email || session.metadata?.patientEmail;
    if (targetEmail && String(targetEmail).trim()) {
      try {
        await sendAppointmentConfirmation(targetEmail, appt);
        console.log(
          `✅ [Service Payment] Email sent successfully for Appt: ${appt._id}`,
        );
      } catch (mailErr) {
        console.error("❌ [Critical Email Error]:", mailErr);
      }
    }

    return res.json({ success: true, appointment: appt });
  } catch (err) {
    console.error("❌ [confirmServicePayment Error]:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
// 3. GET SERVICE APPOINTMENTS (PAGINATED & CONCURRENT)
export const getServiceAppointments = async (req, res) => {
  try {
    const {
      serviceId,
      mobile,
      status,
      page: pageRaw = 1,
      limit: limitRaw = 50,
      search = "",
      createdBy,
    } = req.query;

    const limit = Math.min(200, Math.max(1, parseInt(limitRaw, 10) || 50));
    const page = Math.max(1, parseInt(pageRaw, 10) || 1);
    const skip = (page - 1) * limit;

    const filter = {};
    if (serviceId) filter.serviceId = serviceId;
    if (mobile) filter.mobile = mobile;
    if (status) filter.status = status;
    if (createdBy) filter.createdBy = createdBy;

    if (search) {
      const safeSearch = String(search)
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(safeSearch, "i");
      filter.$or = [{ patientName: re }, { mobile: re }, { notes: re }];
    }

    const [appointment, total] = await Promise.all([
      ServiceAppointment.find(filter)
        .populate("serviceId", "name image imageUrl imageSmall")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceAppointment.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      appointment,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        count: appointment.length,
      },
    });
  } catch (err) {
    console.error("getServiceAppointments Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// 4. GET SERVICE APPOINTMENT BY ID
export const getServiceAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid or malformed appointment ID format provided",
      });
    }

    const appt = await ServiceAppointment.findById(id).lean();
    if (!appt) {
      return res.status(404).json({
        success: false,
        message: "Not found the appointment",
      });
    }
    return res.json({ success: true, data: appt });
  } catch (err) {
    console.error("getServiceAppointmentById Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ==========================================
// UPDATED CONTROLLERS
// ==========================================

// To update an Appointment
export const updateServiceAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const updates = {};
    if (body.status !== undefined) updates.status = body.status;
    if (body.notes !== undefined) updates.notes = body.notes;

    // ... (Keep your existing payment update logic here) ...
    if (body.payment !== undefined && typeof body.payment === "object") {
      if (body.payment.method !== undefined)
        updates["payment.method"] = body.payment.method;
      if (body.payment.status !== undefined)
        updates["payment.status"] = body.payment.status;
      // ... (rest of payment fields)
    }

    // Handle Rescheduling
    if (body.rescheduledTo) {
      const { date, time } = body.rescheduledTo || {};
      if (date) {
        updates["rescheduledTo.date"] = date;
        updates.date = date;
      }
      if (time) {
        updates["rescheduledTo.time"] = String(time);
        const parsed = parseTimeString(String(time));
        if (parsed) {
          updates.hour = parsed.hour;
          updates.minute = parsed.minute;
          updates.ampm = parsed.ampm;
          updates.time = `${String(parsed.hour).padStart(2, "0")}:${String(parsed.minute).padStart(2, "0")} ${parsed.ampm}`;
        }
      }
      if (!body.status && !updates.status) updates.status = "Rescheduled";
    }

    const updated = await ServiceAppointment.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    // ⚡ FIX: Send email after successful update
    if (updated.email && String(updated.email).trim()) {
      sendAppointmentConfirmation(updated.email, updated).catch((mailErr) => {
        console.error(
          "Nodemailer failed for update/reschedule email:",
          mailErr,
        );
      });
    }

    return res.json({ success: true, data: updated });
  } catch (err) {
    console.error("updateServiceAppointment Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// To cancel serviceAppointment
export const cancelServiceAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const appt = await ServiceAppointment.findById(id);
    if (!appt) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }

    if (appt.status === "Completed") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel completed appointment",
      });
    }

    appt.status = "Canceled";

    // Handle Payment/Refund
    if (appt.payment && appt.payment.status === "Paid") {
      appt.payment.status = "Refunded";
      if (stripe && appt.payment.providerId) {
        try {
          await stripe.refunds.create({
            payment_intent: appt.payment.providerId,
          });
        } catch (stripeRefundErr) {
          console.warn("Stripe refund failed:", stripeRefundErr.message);
        }
      }
    }

    await appt.save();

    // ⚡ FIX: Send email after successful cancellation
    if (appt.email && String(appt.email).trim()) {
      sendAppointmentConfirmation(appt.email, appt).catch((mailErr) => {
        console.error("Nodemailer failed for cancellation email:", mailErr);
      });
    }

    return res.json({ success: true, data: appt });
  } catch (err) {
    console.error("cancelServiceAppointment Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ... (Keep the rest of your controller functions the same) ...
// To get the statistic
export const getServiceAppointmentStats = async (req, res) => {
  try {
    const appointmentStats = await ServiceAppointment.aggregate([
      {
        $group: {
          _id: "$serviceId",
          totalAppointments: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] },
          },
          canceled: {
            $sum: { $cond: [{ $eq: ["$status", "Canceled"] }, 1, 0] },
          },
          earning: {
            $sum: {
              $cond: [
                { $eq: ["$status", "Completed"] },
                { $ifNull: ["$fees", 0] },
                0,
              ],
            },
          },
        },
      },
    ]);

    const statsMap = new Map();
    appointmentStats.forEach((stat) => {
      if (stat._id) {
        const keyString = stat._id.toString();
        statsMap.set(keyString, stat);
      }
    });

    const rawServices = await Service.find().sort({ createdAt: -1 }).lean();

    const services = rawServices.map((svc) => {
      const svcIdStr = svc._id.toString();
      const stats = statsMap.get(svcIdStr) || {
        totalAppointments: 0,
        completed: 0,
        canceled: 0,
        earning: 0,
      };

      return {
        _id: svc._id,
        name: svc.name || svc.title || "Service",
        price: svc.price || 0,
        image: svc.imageUrl || svc.image || "",
        totalAppointments: stats.totalAppointments,
        completed: stats.completed,
        canceled: stats.canceled,
        earning: stats.earning,
      };
    });

    return res.json({
      success: true,
      services,
      totalServices: services.length,
    });
  } catch (err) {
    console.error("getServiceAppointmentStats Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get service appointment by patient
export const getServiceAppointmentsByPatient = async (req, res) => {
  try {
    const clerkUserId = resolveClerkUserId(req);
    const { createdAt, mobile, createdBy } = req.query || {};
    const resolvedCreatedBy = createdBy || clerkUserId || null;

    if (!resolvedCreatedBy && !mobile) {
      return res.json({
        success: true,
        data: [],
      });
    }

    const filter = {};
    if (resolvedCreatedBy) filter.createdBy = resolvedCreatedBy;
    if (mobile) filter.mobile = mobile;

    if (createdAt) {
      const startOfDay = new Date(createdAt);
      startOfDay.setUTCHours(0, 0, 0, 0);

      const endOfDay = new Date(createdAt);
      endOfDay.setUTCHours(23, 59, 59, 999);

      filter.createdAt = {
        $gte: startOfDay,
        $lte: endOfDay,
      };
    }

    const list = await ServiceAppointment.find(filter)
      .populate("serviceId", "name image imageUrl price")
      .sort({ createdAt: -1 })
      .lean();

    return res.json({
      success: true,
      data: list,
    });
  } catch (err) {
    console.error("getServiceAppointmentByPatient Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export default {
  createServiceAppointment,
  confirmServicePayment,
  getServiceAppointments,
  getServiceAppointmentById,
  updateServiceAppointment,
  cancelServiceAppointment,
  getServiceAppointmentStats,
  getServiceAppointmentsByPatient,
};
