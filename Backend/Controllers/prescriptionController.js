import mongoose from "mongoose";
import nodemailer from "nodemailer";
import Prescription from "../Models/prescriptionModel.js";
import { prescriptionQueue } from "../utils/prescriptionQueue.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAIL_USER = (process.env.EMAIL_USER || "").trim();
const EMAIL_PASS = (process.env.EMAIL_PASS || "").replace(/\s+/g, "");
const RESEND_API_KEY = (process.env.RESEND_API_KEY || "").trim();
const MAIL_FROM = (
  process.env.MAIL_FROM ||
  (EMAIL_USER
    ? `Medinova Healthcare Suite <${EMAIL_USER}>`
    : "Medinova Healthcare Suite <onboarding@resend.dev>")
).trim();

const withTimeout = (promise, ms, label) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`${label}_TIMEOUT_${ms}MS`)), ms)
    ),
  ]);

function normalizePdfData(body = {}) {
  const raw = body.pdfData ?? body.pdfBase64 ?? body.pdf ?? "";
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.includes("base64,")) return trimmed;
  return `data:application/pdf;base64,${trimmed}`;
}

const fallbackTransporter = nodemailer.createTransport({
  host: (process.env.SMTP_HOST || "smtp.gmail.com").trim(),
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth:
    EMAIL_USER && EMAIL_PASS
      ? { user: EMAIL_USER, pass: EMAIL_PASS }
      : undefined,
  connectionTimeout: 8000,
  greetingTimeout: 8000,
  socketTimeout: 12000,
});

async function sendViaResend({ to, subject, html, filename, pdfBuffer }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [to],
        subject,
        html,
        attachments: [
          {
            filename,
            content: pdfBuffer.toString("base64"),
          },
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend ${res.status}: ${errText}`);
    }
  } finally {
    clearTimeout(timer);
  }
}

async function deliverPrescriptionEmail({ email, name, pdfData }) {
  const base64Content = pdfData.includes(";base64,")
    ? pdfData.split(";base64,").pop()
    : pdfData.split("base64,").pop();

  const pdfBuffer = Buffer.from(base64Content, "base64");
  const safeName = (name || "Patient").replace(/[^a-zA-Z0-9_-]/g, "_");
  const filename = `Prescription_${safeName}.pdf`;
  const subject = "Your Official Medical Prescription - Medinova Clinic";
  const html = `<p>Hello ${name || "Valued Patient"}, your official prescription PDF is attached.</p>`;

  // 1. Fast path: Resend HTTPS API (bypasses Render SMTP blocks)
  if (RESEND_API_KEY) {
    await sendViaResend({ to: email, subject, html, filename, pdfBuffer });
    console.log("[Prescription mail sent via Resend]:", email);
    return;
  }

  // 2. Fallback: SMTP (only if RESEND_API_KEY is not set)
  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("Missing RESEND_API_KEY and EMAIL_USER/EMAIL_PASS.");
  }

  await withTimeout(
    fallbackTransporter.sendMail({
      from: `"Medinova Healthcare Suite" <${EMAIL_USER}>`,
      to: email,
      subject,
      html,
      attachments: [
        {
          filename,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    }),
    10000,
    "SMTP_FALLBACK"
  );
  console.log("[Prescription mail sent via SMTP]:", email);
}

export const sendAndSavePrescription = async (req, res) => {
  try {
    const { email, name, phone, medicines, frequency, doctorId } = req.body || {};
    const normalizedEmail =
      typeof email === "string" ? email.toLowerCase().trim() : "";

    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "A valid patient email address is required.",
      });
    }

    if (!Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one medicine must be prescribed.",
      });
    }

    const pdfData = normalizePdfData(req.body);
    const base64Part = pdfData.includes("base64,")
      ? pdfData.split("base64,")[1]
      : "";
    if (!base64Part || base64Part.length < 32) {
      return res.status(400).json({
        success: false,
        message: "Valid Base64 PDF data is required to generate the attachment.",
      });
    }

    const normalizedMedicines = medicines.map((m) => {
      const rawId = m?._id || m?.medicineId || m?.id;
      return {
        medicineId:
          rawId && mongoose.Types.ObjectId.isValid(rawId) ? rawId : null,
        medicineName:
          m?.displayName || m?.medicineName || m?.name || "Unknown Medicine",
        formula: m?.formula || "",
        dosage: m?.customDosage || m?.dosage || "",
        frequencyFormat: m?.frequencyFormat || "1-0-1",
        durationDays: m?.durationDays || "15",
        timing: m?.timing || "",
        note: m?.note || m?.medicineNote || "",
      };
    });

    const patientName =
      typeof name === "string" && name.trim() ? name.trim() : "Walk-in Patient";
    const patientPhone = typeof phone === "string" ? phone.trim() : "";
    const cleanFrequency =
      typeof frequency === "string" ? frequency.trim() : "";

    // DB write stays fast and bounded
    const newPrescription = await withTimeout(
      Prescription.create({
        patientName,
        patientEmail: normalizedEmail,
        patientPhone,
        doctorId:
          doctorId && mongoose.Types.ObjectId.isValid(doctorId)
            ? doctorId
            : null,
        medicines: normalizedMedicines,
        frequency: cleanFrequency,
      }),
      8000,
      "MONGO_CREATE"
    );

    const jobPayload = {
      prescriptionId: String(newPrescription._id),
      email: normalizedEmail,
      name: patientName,
      phone: patientPhone,
      medicines: normalizedMedicines,
      frequency: cleanFrequency,
      pdfData,
    };

    // Instant 202 response so button never feels stuck
    res.status(202).json({
      success: true,
      message: "Prescription saved. Email is being delivered immediately.",
      data: {
        prescriptionId: newPrescription._id,
        createdAt: newPrescription.createdAt,
      },
    });

    // Background delivery: Resend first (if configured), else queue -> fallback
    setImmediate(async () => {
      try {
        if (RESEND_API_KEY) {
          await deliverPrescriptionEmail({
            email: normalizedEmail,
            name: patientName,
            pdfData,
          });
          return;
        }

        await withTimeout(
          prescriptionQueue.add("send-prescription-email", jobPayload, {
            attempts: 2,
            backoff: { type: "exponential", delay: 1500 },
            removeOnComplete: true,
            removeOnFail: { count: 200 },
          }),
          5000,
          "REDIS_QUEUE_ADD"
        );
      } catch (primaryErr) {
        console.error(
          "[Primary delivery failed -> Fallback]:",
          primaryErr?.message || primaryErr
        );
        try {
          await deliverPrescriptionEmail({
            email: normalizedEmail,
            name: patientName,
            pdfData,
          });
        } catch (fallbackErr) {
          console.error(
            "[Final mail delivery failed]:",
            fallbackErr?.message || fallbackErr
          );
        }
      }
    });
  } catch (error) {
    if (res.headersSent) return;
    console.error("Prescription Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while processing prescription request.",
      error: error.message,
    });
  }
};


















// import mongoose from "mongoose";
// import Prescription from "../Models/prescriptionModel.js";
// import { prescriptionQueue } from "../utils/prescriptionQueue.js";

// // Email validation regex
// const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// export const sendAndSavePrescription = async (req, res) => {
//   try {
//     const { email, name, phone, medicines, frequency, pdfData, doctorId } = req.body;

//     // 1. Strict Input & Payload Validation
//     if (!email || !EMAIL_REGEX.test(email)) {
//       return res.status(400).json({
//         success: false,
//         message: "A valid patient email address is required.",
//       });
//     }

//     if (!medicines || !Array.isArray(medicines) || medicines.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "At least one medicine must be prescribed.",
//       });
//     }

//     if (!pdfData || typeof pdfData !== "string" || !pdfData.includes("base64,")) {
//       return res.status(400).json({
//         success: false,
//         message: "Valid Base64 PDF data is required to generate the attachment.",
//       });
//     }

//     // 2. Lightning-fast MongoDB write with safe ObjectId casting
//     const newPrescription = await Prescription.create({
//       patientName: name ? name.trim() : "Walk-in Patient",
//       patientEmail: email.toLowerCase().trim(),
//       patientPhone: phone ? phone.trim() : "",
//       doctorId: doctorId && mongoose.Types.ObjectId.isValid(doctorId) ? doctorId : null,
//       medicines: medicines.map((m) => ({
//         medicineId: m._id && mongoose.Types.ObjectId.isValid(m._id) ? m._id : null,
//         medicineName: m.displayName || m.medicineName || m.name || "Unknown Medicine",
//         formula: m.formula || "",
//         dosage: m.customDosage || m.dosage || "",
//         timing: m.timing || "",
//       })),
//       frequency: frequency ? frequency.trim() : "",
//     });

//     // 3. Offload to BullMQ with enterprise resilience options
//     await prescriptionQueue.add(
//       "send-prescription-email",
//       {
//         email: email.toLowerCase().trim(),
//         name: name ? name.trim() : "Valued Patient",
//         phone,
//         medicines,
//         frequency,
//         pdfData,
//       },
//       {
//         attempts: 3, // Retry up to 3 times if SMTP fails
//         backoff: {
//           type: "exponential",
//           delay: 2000, // Wait 2s, then 4s, then 8s between retries
//         },
//         removeOnComplete: true, // Delete job from Redis instantly on success to save RAM
//         removeOnFail: { count: 500 }, // Keep only the last 500 failed jobs for debugging
//       }
//     );

//     // Return instant sub-millisecond response to the frontend
//     return res.status(200).json({
//       success: true,
//       message: "Prescription saved and queued for background email delivery successfully!",
//       data: {
//         prescriptionId: newPrescription._id,
//         createdAt: newPrescription.createdAt,
//       },
//     });
//   } catch (error) {
//     console.error("Prescription Controller Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error while processing prescription request.",
//       error: error.message,
//     });
//   }
// };
