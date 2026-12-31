import Appointment from "../Models/Appointment.js";
import { getNextTokenForSlot } from "../utils/AppointmentTokenFilter.js";
import Doctor from "../Models/Doctor.js";
import dotenv from "dotenv";
import Stripe from "stripe";
import { sendAppointmentConfirmation } from "../utils/Nodemailer.js";

import { getAuth } from "@clerk/express";
import { clerkClient } from "@clerk/clerk-sdk-node";

dotenv.config();

const STRIPE_KEY = process.env.STRIPE_SECRET_KEY;
const FRONTEND_URL = process.env.FRONTEND_URL;
const MAJOR_ADMIN_ID = process.env.MAJOR_ADMIN_ID || null;

const stripe = STRIPE_KEY
  ? new Stripe(STRIPE_KEY, { apiVersion: "2023-10-16" })
  : null;

// HELPERS

const safeNumber = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildFrontendBase = (req) => {
  if (FRONTEND_URL) return FRONTEND_URL.replace(/\/$/, "");
  const origin = req.get("origin") || req.get("referer");
  if (origin) return origin.replace(/\/$/, "");
  const host = req.get("host");
  if (host) return `${req.protocol || "http"}://${host}`.replace(/\/$/, "");
  return null;
};

function resolveClerkUserId(req) {
  try {
    const auth = req.auth || {};
    const fromReq =
      auth?.userId || auth?.user_id || auth?.user?.id || req.user?.id || null;
    if (fromReq) return fromReq;
    try {
      const serverAuth = getAuth ? getAuth(req) : null;
      return serverAuth?.userId || null;
    } catch {
      return null;
    }
  } catch {
    return null;
  }
}

// GET APPOINTMENTS
export const getAppointments = async (req, res) => {
  try {
    const {
      doctorId,
      mobile,
      status,
      search = "",
      limit: limitRaw = 50,
      page: pageRaw = 1,
      patientClerkId,
      createdBy,
    } = req.query;

    const limit = Math.min(200, Math.max(1, parseInt(limitRaw, 10) || 50));
    const page = Math.max(1, parseInt(pageRaw, 10) || 1);
    const skip = (page - 1) * limit;

    const filter = {};
    if (doctorId) filter.doctorId = doctorId;
    if (mobile) filter.mobile = mobile;
    if (status) {
      filter.status = new RegExp(`^${escapeRegex(String(status).trim())}$`, "i");
    }
    if (patientClerkId) filter.createdBy = patientClerkId;
    if (createdBy) filter.createdBy = createdBy;
    if (search) {
      const re = new RegExp(escapeRegex(String(search).trim()), "i");
      filter.$or = [{ patientName: re }, { mobile: re }, { notes: re }];
    }

    const [items, total] = await Promise.all([
      Appointment.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("doctorId", "name specialization owner imageUrl image")
        .lean(),
      Appointment.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      appointment: items,
      appointments: items,
      meta: { page, limit, total, count: items.length },
    });
  } catch (err) {
    console.error("GetAppointments Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET APPOINTMENTS BY PATIENT
export const getAppointmentsByPatient = async (req, res) => {
  try {
    const queryCreatedBy = req.query.createdBy || null;
    const clerkUserId = req.auth?.userId || null;
    const resolvedCreatedBy = queryCreatedBy || clerkUserId || null;

    if (!resolvedCreatedBy && req.query.mobile) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const filter = {};
    if (resolvedCreatedBy) filter.createdBy = resolvedCreatedBy;
    if (req.query.mobile) filter.mobile = req.query.mobile;

    const appointments = await Appointment.find(filter)
      .sort({ date: 1, time: 1 })
      .lean();
    return res.json({ success: true, appointments });
  } catch (err) {
    console.error("GetAppointmentsByPatient Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// CREATE APPOINTMENTS BY PATIENT
export const createAppointment = async (req, res) => {
  try {
    const {
      doctorId,
      patientName,
      mobile,
      age = "",
      gender = "",
      date,
      time,
      fee,
      fees,
      notes = "",
      paymentMethod,
      owner: ownerFromBody = null,
      doctorName: doctorNameFromBody,
      speciality: specialityFromBody,
      doctorImageUrl: doctorImageUrlFromBody,
      doctorImagePublicId: doctorImagePublicIdFromBody,
    } = req.body || {};

    const clerkUserId = resolveClerkUserId(req);
    if (!clerkUserId)
      return res
        .status(401)
        .json({ success: false, message: "Authentication is required." });

    if (!doctorId || !patientName || !mobile || !date || !time) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    const numericFee = safeNumber(fees ?? fee ?? 0);
    if (numericFee == null || numericFee < 0) {
      return res
        .status(400)
        .json({ success: false, message: "Fee must be a valid number" });
    }

    const existingBooking = await Appointment.findOne({
      doctorId,
      createdBy: clerkUserId,
      date: String(date),
      time: String(time),
      status: { $nin: ["Canceled", "canceled"] },
    }).lean();

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message:
          "You already have an appointment with this doctor at this slot",
      });
    }

    const doctor = await Doctor.findById(doctorId).lean();
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });

    const tokenNumber = await getNextTokenForSlot(
      doctorId,
      String(date),
      String(time),
    );

    const resolvedOwner =
      ownerFromBody || doctor.owner || MAJOR_ADMIN_ID || String(doctorId);

    const doctorName =
      (doctor.name && String(doctor.name).trim()) ||
      (doctorNameFromBody && String(doctorNameFromBody).trim()) ||
      "";
    const speciality =
      (doctor.specialization && String(doctor.specialization).trim()) ||
      (doctor.speciality && String(doctor.speciality).trim()) ||
      (specialityFromBody && String(specialityFromBody).trim()) ||
      "";
    const doctorImageUrl =
      (doctor.imageUrl && String(doctor.imageUrl).trim()) ||
      (doctor.image && String(doctor.image).trim()) ||
      (doctor.avatarUrl && String(doctor.avatarUrl).trim()) ||
      (doctor.profileImage?.url && String(doctor.profileImage.url).trim()) ||
      (doctorImageUrlFromBody && String(doctorImageUrlFromBody).trim()) ||
      "";
    const doctorImagePublicId =
      (doctor.imagePublicId && String(doctor.imagePublicId).trim()) ||
      (doctor.profileImage?.publicId &&
        String(doctor.profileImage.publicId).trim()) ||
      (doctorImagePublicIdFromBody &&
        String(doctorImagePublicIdFromBody).trim()) ||
      "";
    const doctorImage = { url: doctorImageUrl, publicId: doctorImagePublicId };

    const incomingEmail =
      req.body.email ||
      req.body.patientEmail ||
      req.body.userEmail ||
      req.body.emailAddress ||
      "";

    const base = {
      doctorId: String(doctor._id || doctorId),
      doctorName,
      speciality,
      doctorImage,
      token: tokenNumber,
      patientName: String(patientName).trim(),
      mobile: String(mobile).trim(),
      email: incomingEmail ? String(incomingEmail).trim().toLowerCase() : "",
      age: age ? Number(age) : undefined,
      gender: gender ? String(gender) : "",
      date: String(date),
      time: String(time),
      fees: numericFee,
      status: "Pending",
      payment: {
        method: paymentMethod === "Cash" ? "Cash" : "Online",
        status: "Pending",
        amount: numericFee,
      },
      notes: notes || "",
      createdBy: clerkUserId,
      owner: resolvedOwner,
      sessionId: null,
    };

    if (numericFee === 0) {
      const created = await Appointment.create({
        ...base,
        status: "Confirmed",
        payment: { method: "Free", status: "Paid", amount: 0 },
        paidAt: new Date(),
      });
      if (base.email)
        sendAppointmentConfirmation(base.email, {
          ...base,
          bookingType: "doctor",
          status: "Confirmed",
          paymentStatus: "Paid",
          paymentType: "Free",
        }).catch((err) => console.error("Email error:", err));
      return res
        .status(201)
        .json({ success: true, appointment: created, checkoutUrl: null });
    }

    if (paymentMethod === "Cash") {
      const created = await Appointment.create({
        ...base,
        status: "Pending",
        payment: { method: "Cash", status: "Pending", amount: numericFee },
      });
      if (base.email)
        sendAppointmentConfirmation(base.email, {
          ...base,
          bookingType: "doctor",
          status: "Pending",
          paymentStatus: "Pending",
          paymentType: "Cash",
        }).catch((err) => console.error("Email error:", err));
      return res
        .status(201)
        .json({ success: true, appointment: created, checkoutUrl: null });
    }

    if (!stripe) {
      return res
        .status(500)
        .json({ success: false, message: "Stripe is not configured." });
    }

    const frontBase = buildFrontendBase(req);
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: base.email || undefined,
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: `Appointment - ${String(patientName).slice(0, 40)}`,
            },
            unit_amount: Math.round(numericFee * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${frontBase}/appointment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontBase}/appointment/cancel`,
      metadata: {
        doctorId: String(doctorId),
        patientName: base.patientName,
        token: String(tokenNumber),
      },
    });

    const created = await Appointment.create({
      ...base,
      sessionId: session.id,
      payment: { method: "Online", status: "Pending", amount: numericFee },
      status: "Pending",
    });
    return res
      .status(201)
      .json({ success: true, appointment: created, checkoutUrl: session.url });
  } catch (err) {
    console.error("createAppointment error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const confirmPayment = async (req, res) => {
  const session_id = req.query.session_id || req.query.session_Id;
  try {
    if (!session_id)
      return res
        .status(400)
        .json({ success: false, message: "session id required." });
    if (!stripe) {
      return res
        .status(500)
        .json({ success: false, message: "Stripe is not configured." });
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);
    if (!session || session.payment_status !== "paid")
      return res
        .status(400)
        .json({ success: false, message: "payment not completed" });

    let appt = await Appointment.findOne({ sessionId: session_id });

    if (!appt) {
      const meta = session.metadata || {};
      appt = await Appointment.findOne({
        doctorId: meta.doctorId,
        patientName: meta.patientName,
      });
    }

    if (!appt)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });

    const newToken = await getNextTokenForSlot(
      appt.doctorId,
      appt.date,
      appt.time,
    );

    appt = await Appointment.findByIdAndUpdate(
      appt._id,
      {
        "payment.status": "Paid",
        status: "Confirmed",
        paidAt: new Date(),
        token: newToken,
      },
      { new: true },
    );

    const targetEmail = appt.email || session.customer_email;
    if (targetEmail) {
      await sendAppointmentConfirmation(targetEmail, {
        ...appt.toObject(),
        bookingType: "doctor",
        status: "Confirmed",
        paymentStatus: "Paid",
        paymentType: "Online",
      });
    }
    return res.json({ success: true, appointment: appt });
  } catch (err) {
    console.error("confirmPayment error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};
    const appt = await Appointment.findById(id);
    if (!appt)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });

    const update = {};
    let isRescheduled = false;

    if (body.date || body.time) {
      const finalDate = body.date || appt.date;
      const finalTime = body.time || appt.time;

      const newToken = await getNextTokenForSlot(
        appt.doctorId,
        String(finalDate),
        String(finalTime),
      );

      update.date = finalDate;
      update.time = finalTime;
      update.token = newToken;
      update.status = "Rescheduled";
      isRescheduled = true;
    }

    if (body.status) update.status = body.status;
    if (body.notes !== undefined) update.notes = body.notes;

    const updated = await Appointment.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    })
      .populate({ path: "doctorId", select: "name imageUrl specialization" })
      .lean();

    const clientEmail = body.email || updated.email || null;
    if (clientEmail && (isRescheduled || body.status)) {
      await sendAppointmentConfirmation(clientEmail, {
        ...updated,
        bookingType: "doctor",
        status: updated.status,
      });
    }

    return res.json({ success: true, appointment: updated });
  } catch (err) {
    console.error("updateAppointment error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// CANCEL APPOINTMENT
export const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const clerkUserId = resolveClerkUserId(req);
    if (!clerkUserId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication is required." });
    }

    const appt = await Appointment.findById(id);
    if (!appt) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }

    const isCreator = appt.createdBy === clerkUserId;
    const isOwner = appt.owner === clerkUserId;
    const isAdmin = MAJOR_ADMIN_ID && MAJOR_ADMIN_ID === clerkUserId;

    if (!isCreator && !isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this appointment.",
      });
    }

    if (String(appt.status).toLowerCase() === "completed") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel a completed appointment.",
      });
    }

    appt.status = "Canceled";
    await appt.save();

    const clientEmail = req.body?.email || appt.email || null;
    if (clientEmail) {
      try {
        await sendAppointmentConfirmation(clientEmail, {
          bookingType: "doctor",
          patientName: appt.patientName,
          doctorName: appt.doctorName,
          specialization: appt.speciality,
          date: appt.date,
          time: appt.time,
          fees: appt.fees,
          status: "Canceled",
          paymentStatus: appt.payment?.status,
          paymentType: appt.payment?.method,
        });
      } catch (mailErr) {
        console.error(
          "Nodemailer failed for cancellation email pipeline:",
          mailErr,
        );
      }
    }

    return res.json({ success: true, appointment: appt });
  } catch (err) {
    console.error("cancelAppointment error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET DASHBOARD STATS
export const getStats = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [total, paidAgg, recent] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.aggregate([
        { $match: { "payment.status": "Paid" } },
        { $group: { _id: null, total: { $sum: "$fees" } } },
      ]),
      Appointment.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
    ]);

    const revenue = paidAgg[0]?.total ?? 0;

    return res.json({
      success: true,
      stats: { total, revenue, recentLast7Days: recent },
    });
  } catch (err) {
    console.error("getStats error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET APPOINTMENTS BY DOCTOR
export const getAppointmentsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    if (!doctorId) {
      return res
        .status(400)
        .json({ success: false, message: "Doctor Id Required" });
    }
    const {
      mobile,
      status,
      search = "",
      limit: limitRaw = 50,
      page: pageRaw = 1,
    } = req.query;
    const limit = Math.min(200, Math.max(1, parseInt(limitRaw, 10) || 50));
    const page = Math.max(1, parseInt(pageRaw, 10) || 1);
    const skip = (page - 1) * limit;

    const filter = { doctorId };
    if (mobile) filter.mobile = mobile;
    if (status) {
      filter.status = new RegExp(`^${escapeRegex(String(status).trim())}$`, "i");
    }
    if (search) {
      const re = new RegExp(escapeRegex(String(search).trim()), "i");
      filter.$or = [{ patientName: re }, { mobile: re }, { notes: re }];
    }

    const [items, total] = await Promise.all([
      Appointment.find(filter)
        .sort({ date: 1, time: 1 })
        .skip(skip)
        .limit(limit)
        .populate("doctorId", "name specialization owner imageUrl image")
        .lean(),
      Appointment.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      appointments: items,
      meta: { page, limit, total, count: items.length },
    });
  } catch (err) {
    console.error("getAppointmentsByDoctor error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET REGISTERED USER COUNT FROM CLERK
export async function getRegisteredUserCount(req, res) {
  try {
    const totalUsers = await clerkClient.users.getCount();
    return res.json({ success: true, totalUsers });
  } catch (err) {
    console.error("getRegisteredUserCount error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export default {
  getAppointments,
  getAppointmentsByPatient,
  createAppointment,
  confirmPayment,
  updateAppointment,
  cancelAppointment,
  getStats,
  getAppointmentsByDoctor,
  getRegisteredUserCount,
};









// import Appointment from "../Models/Appointment.js";
// import { getNextTokenForSlot } from "../utils/AppointmentTokenFilter.js";
// import Doctor from "../Models/Doctor.js";
// import dotenv from "dotenv";
// import Stripe from "stripe";
// import { getNextToken } from "../utils/TokenService.js";
// import { sendAppointmentConfirmation } from "../utils/Nodemailer.js";

// import { getAuth } from "@clerk/express";
// import { clerkClient } from "@clerk/clerk-sdk-node";

// dotenv.config();

// const STRIPE_KEY = process.env.STRIPE_SECRET_KEY;
// const FRONTEND_URL = process.env.FRONTEND_URL;
// const MAJOR_ADMIN_ID = process.env.MAJOR_ADMIN_ID || null;

// const stripe = STRIPE_KEY
//   ? new Stripe(STRIPE_KEY, { apiVersion: "2023-10-16" })
//   : null;

// // HELPERS

// const safeNumber = (v) => {
//   const n = Number(v);
//   return Number.isFinite(n) ? n : null;
// };

// const buildFrontendBase = (req) => {
//   if (FRONTEND_URL) return FRONTEND_URL.replace(/\/$/, "");
//   const origin = req.get("origin") || req.get("referer");
//   if (origin) return origin.replace(/\/$/, "");
//   const host = req.get("host");
//   if (host) return `${req.protocol || "http"}://${host}`.replace(/\/$/, "");
//   return null;
// };

// function resolveClerkUserId(req) {
//   try {
//     const auth = req.auth || {};
//     const fromReq =
//       auth?.userId || auth?.user_id || auth?.user?.id || req.user?.id || null;
//     if (fromReq) return fromReq;
//     try {
//       const serverAuth = getAuth ? getAuth(req) : null;
//       return serverAuth?.userId || null;
//     } catch (e) {
//       return null;
//     }
//   } catch (e) {
//     return null;
//   }
// }

// // GET APPOINTMENTS
// export const getAppointments = async (req, res) => {
//   try {
//     const {
//       doctorId,
//       mobile,
//       status,
//       search = "",
//       limit: limitRaw = 50,
//       page: pageRaw = 1,
//       patientClerkId,
//       createdBy,
//     } = req.query;
//     const limit = Math.min(200, Math.max(1, parseInt(limitRaw, 10) || 50));
//     const page = Math.max(1, parseInt(pageRaw, 10) || 1);
//     const skip = (page - 1) * limit;
//     const filter = {};
//     if (doctorId) filter.doctorId = doctorId;
//     if (mobile) filter.mobile = mobile;
//     if (status) filter.status = status;
//     if (patientClerkId) filter.createdBy = patientClerkId;
//     if (createdBy) filter.createdBy = createdBy;
//     if (search) {
//       const re = new RegExp(search, "i");
//       filter.$or = [{ patientName: re }, { mobile: re }, { notes: re }];
//     }

//     const [items, total] = await Promise.all([
//       Appointment.find(filter)
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(limit)
//         .populate("doctorId", "name specialization owner imageUrl image")
//         .lean(),
//       Appointment.countDocuments(filter),
//     ]);

//     return res.json({
//       success: true,
//       appointment: items,
//       meta: { page, limit, total, count: items.length },
//     });
//   } catch (err) {
//     console.error("GetAppointments Error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // GET APPOINTMENTS BY PATIENT
// export const getAppointmentsByPatient = async (req, res) => {
//   try {
//     const queryCreatedBy = req.query.createdBy || null;
//     const clerkUserId = req.auth?.userId || null;
//     const resolvedCreatedBy = queryCreatedBy || clerkUserId || null;

//     if (!resolvedCreatedBy && req.query.mobile) {
//       return res.status(401).json({
//         success: false,
//         message: "Authentication required",
//       });
//     }

//     const filter = {};
//     if (resolvedCreatedBy) filter.createdBy = resolvedCreatedBy;
//     if (req.query.mobile) filter.mobile = req.query.mobile;

//     const appointments = await Appointment.find(filter)
//       .sort({ date: 1, time: 1 })
//       .lean();
//     return res.json({ success: true, appointments });
//   } catch (err) {
//     console.error("GetAppointmentsByPatient Error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };



// // CREATE APPOINTMENTS BY PATIENT
// export const createAppointment = async (req, res) => {
//   try {
//     const {
//       doctorId,
//       patientName,
//       mobile,
//       age = "",
//       gender = "",
//       date,
//       time,
//       fee,
//       fees,
//       notes = "",
//       email,
//       paymentMethod,
//       owner: ownerFromBody = null,
//       doctorName: doctorNameFromBody,
//       speciality: specialityFromBody,
//       doctorImageUrl: doctorImageUrlFromBody,
//       doctorImagePublicId: doctorImagePublicIdFromBody,
//     } = req.body || {};

//     const clerkUserId = resolveClerkUserId(req);
//     if (!clerkUserId)
//       return res
//         .status(401)
//         .json({ success: false, message: "Authentication is required." });

//     if (!doctorId || !patientName || !mobile || !date || !time) {
//       return res
//         .status(400)
//         .json({ success: false, message: "All fields are required." });
//     }

//     const numericFee = safeNumber(fees ?? fee ?? 0);
//     if (numericFee == null || numericFee < 0) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Fee must be a valid number" });
//     }

//     const existingBooking = await Appointment.findOne({
//       doctorId,
//       createdBy: clerkUserId,
//       date: String(date),
//       time: String(time),
//       status: { $nin: ["Canceled", "canceled"] },
//     }).lean();

//     if (existingBooking) {
//       return res
//         .status(409)
//         .json({
//           success: false,
//           message:
//             "You already have an appointment with this doctor at this slot",
//         });
//     }

//     let doctor = await Doctor.findById(doctorId).lean();
//     if (!doctor)
//       return res
//         .status(404)
//         .json({ success: false, message: "Doctor not found" });

//     // Use the new Slot-specific Token Logic
//     const tokenNumber = await getNextTokenForSlot(
//       doctorId,
//       String(date),
//       String(time),
//     );

//     let resolvedOwner = ownerFromBody || doctor.owner || null;
//     if (!resolvedOwner) resolvedOwner = MAJOR_ADMIN_ID || String(doctorId);

//     const doctorName =
//       (doctor.name && String(doctor.name).trim()) ||
//       (doctorNameFromBody && String(doctorNameFromBody).trim()) ||
//       "";
//     const speciality =
//       (doctor.specialization && String(doctor.specialization).trim()) ||
//       (doctor.speciality && String(doctor.speciality).trim()) ||
//       (specialityFromBody && String(specialityFromBody).trim()) ||
//       "";
//     const doctorImageUrl =
//       (doctor.imageUrl && String(doctor.imageUrl).trim()) ||
//       (doctor.image && String(doctor.image).trim()) ||
//       (doctor.avatarUrl && String(doctor.avatarUrl).trim()) ||
//       (doctor.profileImage?.url && String(doctor.profileImage.url).trim()) ||
//       (doctorImageUrlFromBody && String(doctorImageUrlFromBody).trim()) ||
//       "";
//     const doctorImagePublicId =
//       (doctor.imagePublicId && String(doctor.imagePublicId).trim()) ||
//       (doctor.profileImage?.publicId &&
//         String(doctor.profileImage.publicId).trim()) ||
//       (doctorImagePublicIdFromBody &&
//         String(doctorImagePublicIdFromBody).trim()) ||
//       "";
//     const doctorImage = { url: doctorImageUrl, publicId: doctorImagePublicId };

//     const incomingEmail =
//       req.body.email ||
//       req.body.patientEmail ||
//       req.body.userEmail ||
//       req.body.emailAddress ||
//       "";

//     const base = {
//       doctorId: String(doctor._id || doctorId),
//       doctorName,
//       speciality,
//       doctorImage,
//       token: tokenNumber,
//       patientName: String(patientName).trim(),
//       mobile: String(mobile).trim(),
//       email: incomingEmail ? String(incomingEmail).trim().toLowerCase() : "",
//       age: age ? Number(age) : undefined,
//       gender: gender ? String(gender) : "",
//       date: String(date),
//       time: String(time),
//       fees: numericFee,
//       status: "Pending",
//       payment: {
//         method: paymentMethod === "Cash" ? "Cash" : "Online",
//         status: "Pending",
//         amount: numericFee,
//       },
//       notes: notes || "",
//       createdBy: clerkUserId,
//       owner: resolvedOwner,
//       sessionId: null,
//     };

//     if (numericFee === 0) {
//       const created = await Appointment.create({
//         ...base,
//         status: "Confirmed",
//         payment: { method: "Free", status: "Paid", amount: 0 },
//         paidAt: new Date(),
//       });
//       if (base.email)
//         sendAppointmentConfirmation(base.email, {
//           ...base,
//           bookingType: "doctor",
//           status: "Confirmed",
//           paymentStatus: "Paid",
//           paymentType: "Free",
//         }).catch((err) => console.error("Email error:", err));
//       return res
//         .status(201)
//         .json({ success: true, appointment: created, checkoutUrl: null });
//     }

//     if (paymentMethod === "Cash") {
//       const created = await Appointment.create({
//         ...base,
//         status: "Pending",
//         payment: { method: "Cash", status: "Pending", amount: numericFee },
//       });
//       if (base.email)
//         sendAppointmentConfirmation(base.email, {
//           ...base,
//           bookingType: "doctor",
//           status: "Pending",
//           paymentStatus: "Pending",
//           paymentType: "Cash",
//         }).catch((err) => console.error("Email error:", err));
//       return res
//         .status(201)
//         .json({ success: true, appointment: created, checkoutUrl: null });
//     }

//     const frontBase = buildFrontendBase(req);
//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       mode: "payment",
//       customer_email: base.email || undefined,
//       line_items: [
//         {
//           price_data: {
//             currency: "inr",
//             product_data: {
//               name: `Appointment - ${String(patientName).slice(0, 40)}`,
//             },
//             unit_amount: Math.round(numericFee * 100),
//           },
//           quantity: 1,
//         },
//       ],
//       success_url: `${frontBase}/appointment/success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${frontBase}/appointment/cancel`,
//       metadata: {
//         doctorId: String(doctorId),
//         patientName: base.patientName,
//         token: String(tokenNumber),
//       },
//     });

//     const created = await Appointment.create({
//       ...base,
//       sessionId: session.id,
//       payment: { method: "Online", status: "Pending", amount: numericFee },
//       status: "Pending",
//     });
//     return res
//       .status(201)
//       .json({ success: true, appointment: created, checkoutUrl: session.url });
//   } catch (err) {
//     console.error("createAppointment error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// export const confirmPayment = async (req, res) => {
//   const session_id = req.query.session_id || req.query.session_Id;
//   try {
//     if (!session_id)
//       return res
//         .status(400)
//         .json({ success: false, message: "session id required." });
//     const session = await stripe.checkout.sessions.retrieve(session_id);
//     if (!session || session.payment_status !== "paid")
//       return res
//         .status(400)
//         .json({ success: false, message: "payment not completed" });

//     let appt = await Appointment.findOne({ sessionId: session_id });

//     // If not found, look by metadata or use logic
//     if (!appt) {
//       const meta = session.metadata || {};
//       appt = await Appointment.findOne({
//         doctorId: meta.doctorId,
//         patientName: meta.patientName,
//       });
//     }

//     if (!appt)
//       return res
//         .status(404)
//         .json({ success: false, message: "Appointment not found" });

//     // Recalculate token on confirmation to ensure accuracy
//     const newToken = await getNextTokenForSlot(
//       appt.doctorId,
//       appt.date,
//       appt.time,
//     );

//     appt = await Appointment.findByIdAndUpdate(
//       appt._id,
//       {
//         "payment.status": "Paid",
//         status: "Confirmed",
//         paidAt: new Date(),
//         token: newToken,
//       },
//       { new: true },
//     );

//     const targetEmail = appt.email || session.customer_email;
//     if (targetEmail) {
//       await sendAppointmentConfirmation(targetEmail, {
//         ...appt.toObject(),
//         bookingType: "doctor",
//         status: "Confirmed",
//         paymentStatus: "Paid",
//         paymentType: "Online",
//       });
//     }
//     return res.json({ success: true, appointment: appt });
//   } catch (err) {
//     console.error("confirmPayment error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// export const updateAppointment = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const body = req.body || {};
//     const appt = await Appointment.findById(id);
//     if (!appt)
//       return res
//         .status(404)
//         .json({ success: false, message: "Appointment not found" });

//     const update = {};
//     let isRescheduled = false;

//     if (body.date || body.time) {
//       const finalDate = body.date || appt.date;
//       const finalTime = body.time || appt.time;

//       // Calculate NEW token for the new slot
//       const newToken = await getNextTokenForSlot(
//         appt.doctorId,
//         String(finalDate),
//         String(finalTime),
//       );

//       update.date = finalDate;
//       update.time = finalTime;
//       update.token = newToken; // Update token
//       update.status = "Rescheduled";
//       isRescheduled = true;
//     }

//     if (body.status) update.status = body.status;
//     if (body.notes !== undefined) update.notes = body.notes;

//     const updated = await Appointment.findByIdAndUpdate(id, update, {
//       new: true,
//       runValidators: true,
//     })
//       .populate({ path: "doctorId", select: "name imageUrl specialization" })
//       .lean();

//     const clientEmail = body.email || updated.email || null;
//     if (clientEmail && (isRescheduled || body.status)) {
//       await sendAppointmentConfirmation(clientEmail, {
//         ...updated,
//         bookingType: "doctor",
//         status: updated.status,
//       });
//     }

//     return res.json({ success: true, appointment: updated });
//   } catch (err) {
//     console.error("updateAppointment error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // CANCEL APPOINTMENT
// export const cancelAppointment = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const clerkUserId = resolveClerkUserId(req);
//     if (!clerkUserId) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Authentication is required." });
//     }

//     const appt = await Appointment.findById(id);
//     if (!appt) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Appointment not found" });
//     }

//     const isCreator = appt.createdBy === clerkUserId;
//     const isOwner = appt.owner === clerkUserId;
//     const isAdmin = MAJOR_ADMIN_ID && MAJOR_ADMIN_ID === clerkUserId;

//     if (!isCreator && !isOwner && !isAdmin) {
//       return res.status(403).json({
//         success: false,
//         message: "You are not authorized to cancel this appointment.",
//       });
//     }

//     if (appt.status === "Completed") {
//       return res.status(400).json({
//         success: false,
//         message: "Cannot cancel a completed appointment.",
//       });
//     }

//     appt.status = "Canceled";
//     await appt.save();

//     /* NODEMAILER INTEGRATION: Cancel appointment updates fallback notification */
//     const clientEmail = req.body?.email || appt.email || null;
//     if (clientEmail) {
//       try {
//         await sendAppointmentConfirmation(clientEmail, {
//           bookingType: "doctor",
//           patientName: appt.patientName,
//           doctorName: appt.doctorName,
//           specialization: appt.speciality,
//           date: appt.date,
//           time: appt.time,
//           fees: appt.fees,
//           status: "Canceled",
//           paymentStatus: appt.payment?.status,
//           paymentType: appt.payment?.method,
//         });
//       } catch (mailErr) {
//         console.error(
//           "Nodemailer failed for cancellation email pipeline:",
//           mailErr,
//         );
//       }
//     }

//     return res.json({ success: true, appointment: appt });
//   } catch (err) {
//     console.error("cancelAppointment error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // GET DASHBOARD STATS
// export const getStats = async (req, res) => {
//   try {
//     const sevenDaysAgo = new Date();
//     sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

//     const [total, paidAgg, recent] = await Promise.all([
//       Appointment.countDocuments(),
//       Appointment.aggregate([
//         { $match: { "payment.status": "Paid" } },
//         { $group: { _id: null, total: { $sum: "$fees" } } },
//       ]),
//       Appointment.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
//     ]);

//     const revenue = paidAgg[0]?.total ?? 0;

//     return res.json({
//       success: true,
//       stats: { total, revenue, recentLast7Days: recent },
//     });
//   } catch (err) {
//     console.error("getStats error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // GET APPOINTMENTS BY DOCTOR
// export const getAppointmentsByDoctor = async (req, res) => {
//   try {
//     const { doctorId } = req.params;
//     if (!doctorId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Doctor Id Required" });
//     }
//     const {
//       mobile,
//       status,
//       search = "",
//       limit: limitRaw = 50,
//       page: pageRaw = 1,
//     } = req.query;
//     const limit = Math.min(200, Math.max(1, parseInt(limitRaw, 10) || 50));
//     const page = Math.max(1, parseInt(pageRaw, 10) || 1);
//     const skip = (page - 1) * limit;

//     const filter = { doctorId };
//     if (mobile) filter.mobile = mobile;
//     if (status) filter.status = status;
//     if (search) {
//       const re = new RegExp(search, "i");
//       filter.$or = [{ patientName: re }, { mobile: re }, { notes: re }];
//     }

//     const [items, total] = await Promise.all([
//       Appointment.find(filter)
//         .sort({ date: 1, time: 1 })
//         .skip(skip)
//         .limit(limit)
//         .populate("doctorId", "name specialization owner imageUrl image")
//         .lean(),
//       Appointment.countDocuments(filter),
//     ]);

//     return res.json({
//       success: true,
//       appointments: items,
//       meta: { page, limit, total, count: items.length },
//     });
//   } catch (err) {
//     console.error("getAppointmentsByDoctor error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // GET REGISTERED USER COUNT FROM CLERK
// export async function getRegisteredUserCount(req, res) {
//   try {
//     const totalUsers = await clerkClient.users.getCount();
//     return res.json({ success: true, totalUsers });
//   } catch (err) {
//     console.error("getRegisteredUserCount error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// export default {
//   getAppointments,
//   getAppointmentsByPatient,
//   createAppointment,
//   confirmPayment,
//   updateAppointment,
//   cancelAppointment,
//   getStats,
//   getAppointmentsByDoctor,
//   getRegisteredUserCount,
// };
