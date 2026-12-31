import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const EMAIL_USER = (process.env.EMAIL_USER || "").trim();
const EMAIL_PASS = (process.env.EMAIL_PASS || "").replace(/\s+/g, "");
const RESEND_API_KEY = (process.env.RESEND_API_KEY || "").trim();
const MAIL_FROM = (
  process.env.MAIL_FROM ||
  (EMAIL_USER ? `Medinova Healthcare <${EMAIL_USER}>` : "Medinova Healthcare <onboarding@resend.dev>")
).trim();

console.log("⚙️ Initializing Nodemailer Engine...");
console.log(
  "⚙️ Checking Env Credentials -> USER:",
  EMAIL_USER ? "Present" : "MISSING",
  "| PASS:",
  EMAIL_PASS ? "Present" : "MISSING",
  "| RESEND:",
  RESEND_API_KEY ? "Present" : "MISSING"
);

const smtpPort = Number(process.env.SMTP_PORT) || 587;
const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: EMAIL_USER && EMAIL_PASS ? { user: EMAIL_USER, pass: EMAIL_PASS } : undefined,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

transporter.verify((error) => {
  if (error) {
    console.error("❌ NODEMAILER SMTP CONFIGURATION FAILED:", error.message);
  } else {
    console.log("✅ NODEMAILER SMTP SERVER READY TO SEND EMAILS");
  }
});

async function sendViaResend({ to, subject, html, attachments = [] }) {
  if (!RESEND_API_KEY) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [to],
      subject,
      html,
      attachments: attachments.map((a) => ({
        filename: a.filename,
        content: Buffer.isBuffer(a.content) ? a.content.toString("base64") : a.content,
      })),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error ${res.status}: ${errText}`);
  }
  return true;
}

export async function sendAppointmentConfirmation(toEmail, details = {}) {
  console.log(`✉️ Starting email dispatch process for: ${toEmail}`);

  if (!toEmail || !toEmail.includes("@")) {
    console.error("⚠ Nodemailer Aborted: Invalid email string provided.");
    return false;
  }

  try {
    const patientName = details.patientName || "Valued Patient";
    const doctorName = details.doctorName || "Medical Consultant";
    const specialization =
      details.specialization || details.speciality || "General Medicine";
    const date = details.date || "-";
    const token =
      details.token !== undefined && details.token !== null ? details.token : "-";

    let time = details.time || "-";
    if (details.hour !== undefined && details.hour !== null) {
      const formattedMinute = String(details.minute ?? 0).padStart(2, "0");
      time = `${details.hour}:${formattedMinute} ${details.ampm || ""}`.trim();
    }

    const fee = details.fees ?? details.fee ?? 0;
    const paymentType = details.paymentType || details.payment?.method || "Cash";
    const paymentStatus = details.paymentStatus || details.payment?.status || "Pending";

    const serviceName = details.serviceName || details.serviceId?.name || "";
    const isService = details.bookingType === "service" || Boolean(serviceName);
    const currentStatus = details.status || "Pending";

    const isCancelled = currentStatus.toLowerCase() === "canceled";
    const cancellationReason =
      details.cancellationReason ||
      details.reason ||
      "Unexpected scheduling conflict or provider unavailability.";

    let statusColor = "#b45309";
    let statusBg = "#fef3c7";
    let statusText = "Booking Pending";

    switch (currentStatus.toLowerCase()) {
      case "confirmed":
        statusColor = "#15803d";
        statusBg = "#dcfce7";
        statusText = "Booking Confirmed";
        break;
      case "canceled":
        statusColor = "#b91c1c";
        statusBg = "#fee2e2";
        statusText = "Booking Canceled";
        break;
      case "rescheduled":
        statusColor = "#1d4ed8";
        statusBg = "#dbeafe";
        statusText = "Booking Rescheduled";
        break;
    }

    const isPaid = ["paid", "completed", "success", "successful"].includes(
      paymentStatus.toLowerCase()
    );
    const refundInfoText = isPaid
      ? `Since you have already paid the consultation fee, a full refund of <strong>₹${fee}</strong> has been initiated. This will be credited back to your original payment method within <strong>5 to 7 business days</strong>.`
      : "As this was a cash/pending payment booking, no charges have been processed, and no refund is necessary.";

    const dynamicSubject = isCancelled
      ? "⚠ Booking Cancellation Notice - Medinova Healthcare"
      : isService
        ? "✨ Service Booking Confirmation"
        : "🩺 Appointment Confirmation";

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="margin:0; background:#f4f6f9; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
<div style="max-width:650px; margin:30px auto; background:#ffffff; border-radius:12px; box-shadow:0 8px 24px rgba(15, 23, 42, 0.06); overflow:hidden; border:1px solid #e2e8f0;">
  <div style="background: ${isCancelled ? "linear-gradient(135deg, #0f172a 0%, #be123c 100%)" : "linear-gradient(135deg, #0f172a 0%, #0284c7 100%)"}; padding:35px; text-align:center;">
    <h1 style="margin:0; color:#ffffff; font-size:32px; font-weight:800; letter-spacing:1px;">MEDINOVA</h1>
    <p style="margin:5px 0 0 0; color:#e0f2fe; font-size:14px; letter-spacing:2px; text-transform:uppercase;">Healthcare Excellence</p>
  </div>
  <div style="padding:40px 35px;">
    <div style="margin-bottom: 25px;">
      <span style="background-color:${statusBg}; color:${statusColor}; padding:6px 14px; border-radius:50px; font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">${statusText}</span>
      <span style="margin-left: 15px; font-size: 16px;">
        <strong style="color: #000;">Token</strong>
        <span style="color: #0284c7; font-size: 20px; font-weight: 800;"># ${token}</span>
      </span>
    </div>
    <h2 style="margin-top:0; color:#0f172a; font-size:24px; font-weight:700;">
      ${isCancelled ? "Booking Cancellation Summary" : isService ? "Service Booking Summary" : "Appointment Confirmation Overview"}
    </h2>
    <p style="color:#475569; font-size:15px; line-height:1.6;">Hello <strong>${patientName}</strong>,</p>
    <p style="color:#475569; font-size:15px; line-height:1.6; margin-bottom:30px;">
      ${isCancelled
        ? "We sincerely regret to inform you that your booking at Medinova Healthcare has been <strong>canceled</strong>."
        : "Thank you for choosing <strong>Medinova Healthcare</strong>. Your booking request has been successfully processed."}
    </p>
    <table style="width:100%; border-collapse:collapse; margin-top:25px;">
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; width:35%;">Patient Name</td><td style="padding:12px 16px; border:1px solid #e2e8f0; font-weight:700;">${patientName}</td></tr>
      ${isCancelled ? `<tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#fff1f2; color:#be123c; font-weight:600;">Cancellation Reason</td><td style="padding:12px 16px; border:1px solid #e2e8f0; color:#9f1239;">${cancellationReason}</td></tr>` : ""}
      ${isService
        ? `<tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Selected Service</td><td style="padding:12px 16px; border:1px solid #e2e8f0; color:#0284c7; font-weight:700;">${serviceName}</td></tr>`
        : `<tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Assigned Specialist</td><td style="padding:12px 16px; border:1px solid #e2e8f0; color:#0284c7; font-weight:700;">${doctorName}</td></tr>
           <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Specialization</td><td style="padding:12px 16px; border:1px solid #e2e8f0;">${specialization}</td></tr>`
      }
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Appointment Date</td><td style="padding:12px 16px; border:1px solid #e2e8f0;">${date}</td></tr>
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Allocated Time Slot</td><td style="padding:12px 16px; border:1px solid #e2e8f0;">${time}</td></tr>
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Consultation Fee</td><td style="padding:12px 16px; border:1px solid #e2e8f0; color:#be123c; font-weight:700;">₹${fee}</td></tr>
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Payment Method</td><td style="padding:12px 16px; border:1px solid #e2e8f0;">${paymentType}</td></tr>
      <tr><td style="padding:12px 16px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600;">Payment Status</td><td style="padding:12px 16px; border:1px solid #e2e8f0; font-weight:700; color:${statusColor};">${paymentStatus}</td></tr>
    </table>
    <div style="margin-top:30px; background:${isCancelled ? "#fff1f2" : "#f0fdf4"}; border-left:4px solid ${isCancelled ? "#f43f5e" : "#16a34a"}; padding:16px;">
      <p style="margin:0; font-size:14px; color:${isCancelled ? "#9f1239" : "#166534"};">
        ${isCancelled ? `<strong>Refund Status:</strong> ${refundInfoText}` : "<strong>Important Checklist:</strong> Please arrive at least 10 minutes early."}
      </p>
    </div>
  </div>
  <div style="background:#0f172a; padding:20px; text-align:center; color:#94a3b8; font-size:13px;">&copy; 2026 Medinova Healthcare. All rights reserved.</div>
</div>
</body>
</html>`;

    if (EMAIL_USER && EMAIL_PASS) {
      try {
        console.log("⚡ Sending mail payload via SMTP...");
        const info = await transporter.sendMail({
          from: MAIL_FROM,
          to: toEmail,
          subject: dynamicSubject,
          html,
        });
        console.log(`✅ EMAIL DELIVERED SUCCESSFULLY: ${info.messageId}`);
        return true;
      } catch (smtpError) {
        console.error("❌ SMTP SEND FAILED:", smtpError.message || smtpError);
      }
    }

    if (RESEND_API_KEY) {
      await sendViaResend({ to: toEmail, subject: dynamicSubject, html });
      console.log("✅ EMAIL DELIVERED VIA RESEND API");
      return true;
    }

    return false;
  } catch (error) {
    console.error("❌ NODEMAILER RUNTIME EXCEPTION INTERCEPTED:", error.message || error);
    return false;
  }
}

////////////////////************************************** */

// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config();

// console.log("⚙️ Initializing Nodemailer Engine...");
// console.log(
//   "⚙️ Checking Env Credentials -> USER:",
//   process.env.EMAIL_USER ? "Present" : "MISSING",
//   "| PASS:",
//   process.env.EMAIL_PASS ? "Present" : "MISSING",
// );

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   pool: true, // ⚡ This activates the open highway
//   maxConnections: 5, // ⚡ Limits simultaneous connections to Google
//   maxMessages: 100,
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS, // Must be your 16-digit Google App Password!
//   },
// });

// // Immediately verify SMTP connectivity on boot
// transporter.verify((error) => {
//   if (error) {
//     console.error("❌ NODEMAILER SMTP CONFIGURATION FAILED:", error.message);
//   } else {
//     console.log("✅ NODEMAILER SMTP SERVER READY TO SEND EMAILS");
//   }
// });

// export async function sendAppointmentConfirmation(toEmail, details = {}) {
//   console.log(`✉️ Starting email dispatch process for: ${toEmail}`);

//   if (!toEmail || !toEmail.includes("@")) {
//     console.error("⚠ Nodemailer Aborted: Invalid email string provided.");
//     return false;
//   }

//   try {
//     // 1. SAFELY EXTRACT VARIABLES WITH FALLBACKS FROM THE DETAILS OBJECT
//     const patientName = details.patientName || "Valued Patient";
//     const doctorName = details.doctorName || "Medical Consultant";
//     const specialization =
//       details.specialization || details.speciality || "General Medicine";
//     const date = details.date || "-";
//     const token =
//       details.token !== undefined && details.token !== null
//         ? details.token
//         : "-";

//     // --- SMART TIME CONSTRUCTION ---
//     let time = details.time || "-";
//     if (details.hour !== undefined && details.hour !== null) {
//       const formattedMinute = String(details.minute ?? 0).padStart(2, "0");
//       time = `${details.hour}:${formattedMinute} ${details.ampm || ""}`.trim();
//     }
//     // -------------------------------

//     const fee = details.fees ?? details.fee ?? 0;
//     const paymentType =
//       details.paymentType || details.payment?.method || "Cash";
//     const paymentStatus =
//       details.paymentStatus || details.payment?.status || "Pending";

//     const serviceName = details.serviceName || details.serviceId?.name || "";
//     const isService = details.bookingType === "service" || Boolean(serviceName);
//     const currentStatus = details.status || "Pending";

//     // 2. DYNAMIC STATE CONFIGURATION (CANCELED VS ACTIVE)
//     const isCancelled = currentStatus.toLowerCase() === "canceled";
//     const cancellationReason =
//       details.cancellationReason ||
//       details.reason ||
//       "Unexpected scheduling conflict or provider unavailability.";

//     let statusColor = "#b45309"; // Dark Amber
//     let statusBg = "#fef3c7";
//     let statusText = "Booking Pending";

//     switch (currentStatus.toLowerCase()) {
//       case "confirmed":
//         statusColor = "#15803d"; // Dark Green
//         statusBg = "#dcfce7";
//         statusText = "Booking Confirmed";
//         break;
//       case "canceled":
//         statusColor = "#b91c1c"; // Dark Red
//         statusBg = "#fee2e2";
//         statusText = "Booking Canceled";
//         break;
//       case "rescheduled":
//         statusColor = "#1d4ed8"; // Dark Blue
//         statusBg = "#dbeafe";
//         statusText = "Booking Rescheduled";
//         break;
//     }

//     // Determine refund phrasing based on payment status
//     const isPaid = ["paid", "completed", "success", "successful"].includes(
//       paymentStatus.toLowerCase(),
//     );
//     let refundInfoText = "";
//     if (isPaid) {
//       refundInfoText = `Since you have already paid the consultation fee, a full refund of <strong>₹${fee}</strong> has been initiated. This will be credited back to your original payment method within <strong>5 to 7 business days</strong>.`;
//     } else {
//       refundInfoText =
//         "As this was a cash/pending payment booking, no charges have been processed, and no refund is necessary.";
//     }

//     // Dynamic Subject Line
//     const dynamicSubject = isCancelled
//       ? "⚠ Booking Cancellation Notice - Medinova Healthcare"
//       : isService
//         ? "✨ Service Booking Confirmation"
//         : "🩺 Appointment Confirmation";

//     const mailOptions = {
//       from: `"Medinova Healthcare" <${process.env.EMAIL_USER}>`,
//       to: toEmail,
//       subject: dynamicSubject,

//       html: `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="utf-8"/>
// </head>
// <body style="margin:0; background:#f4f6f9; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">

// <div style="max-width:650px; margin:30px auto; background:#ffffff; border-radius:12px; box-shadow:0 8px 24px rgba(15, 23, 42, 0.06); overflow:hidden; border:1px solid #e2e8f0;">

//   <!-- Modern Interactive Gradient Header (Switches to a sleek Dark Rose/Slate theme if cancelled) -->
//   <div style="background: ${isCancelled ? "linear-gradient(135deg, #0f172a 0%, #be123c 100%)" : "linear-gradient(135deg, #0f172a 0%, #0284c7 100%)"}; padding:35px; text-align:center;">
//     <h1 style="margin:0; color:#ffffff; font-size:32px; font-weight:800; letter-spacing:1px;">MEDINOVA</h1>
//     <p style="margin:5px 0 0 0; color:#e0f2fe; font-size:14px; letter-spacing:2px; text-transform:uppercase;">Healthcare Excellence</p>
//   </div>

//   <div style="padding:40px 35px;">

//     <!-- Interactive Status Badge Layout -->
//     <div style="margin-bottom: 25px;">
//       <span style="background-color:${statusBg}; color:${statusColor}; padding:6px 14px; border-radius:50px; font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">
//         ${statusText}
//       </span>

//        <!-- TOKEN LOGIC ADDED HERE -->
//        <span style="margin-left: 15px; font-size: 16px;">
//         <strong style="color: #000;">Token</strong> 
//         <span style="color: #0284c7; font-size: 20px; font-weight: 800;"># ${token}</span>
//      </span>

//     </div>

    
    

//     <h2 style="margin-top:0; color:#0f172a; font-size:24px; font-weight:700;">
//       ${isCancelled ? "Booking Cancellation Summary" : isService ? "Service Booking Summary" : "Appointment Confirmation Overview"}
//     </h2>

//     <p style="color:#475569; font-size:15px; line-height:1.6;">
//       Hello <strong>${patientName}</strong>,
//     </p>

//     ${
//       isCancelled
//         ? `
//     <p style="color:#475569; font-size:15px; line-height:1.6; margin-bottom:30px;">
//       We sincerely regret to inform you that your booking at Medinova Healthcare has been <strong>canceled</strong>. We apologize for any inconvenience this may cause to your schedule, and we are committed to making things right.
//     </p>
//     `
//         : `
//     <p style="color:#475569; font-size:15px; line-height:1.6; margin-bottom:30px;">
//       Thank you for choosing <strong>Medinova Healthcare</strong>. Your booking request has been successfully processed in our clinical network data stream.
//     </p>
//     `
//     }

//     <!-- Original Dimensions Table with High-End Colorful Styles -->
//     <table style="width:100%; border-collapse:collapse; margin-top:25px; box-shadow:0 2px 8px rgba(0,0,0,0.02);">

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px; width:35%;">Patient Name</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#0f172a; font-weight:700; font-size:14px;">${patientName}</td>
//       </tr>

//       ${
//         isCancelled
//           ? `
//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#fff1f2; color:#be123c; font-weight:600; font-size:14px;">Cancellation Reason</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#9f1239; font-weight:600; font-size:14px;">${cancellationReason}</td>
//       </tr>
//       `
//           : ""
//       }

//       ${
//         isService
//           ? `
//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Selected Service</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#0284c7; font-weight:700; font-size:14px;">${serviceName}</td>
//       </tr>
//       `
//           : `
//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Assigned Specialist</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#0284c7; font-weight:700; font-size:14px;">${doctorName}</td>
//       </tr>
//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Specialization</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#475569; font-weight:600; font-size:14px;">${specialization}</td>
//       </tr>
//       `
//       }

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Appointment Date</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#0f172a; font-weight:600; font-size:14px;">${date}</td>
//       </tr>

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Allocated Time Slot</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#0f172a; font-weight:600; font-size:14px;">${time}</td>
//       </tr>

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Consultation Fee</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#be123c; font-weight:700; font-size:16px;">₹${fee}</td>
//       </tr>

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Payment Method</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; color:#475569; font-weight:600; font-size:14px;">${paymentType}</td>
//       </tr>

//       <tr>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; background:#f8fafc; color:#64748b; font-weight:600; font-size:14px;">Payment Status</td>
//         <td style="padding:14px 18px; border:1px solid #e2e8f0; font-weight:700; font-size:14px; color:${statusColor};">
//           ${paymentStatus}
//         </td>
//       </tr>

//     </table>

//     <!-- Beautiful Callout Accent Block (Switches layout dynamically based on cancellation status) -->
//     ${
//       isCancelled
//         ? `
//     <div style="margin-top:35px; background: #fff1f2; border-left: 4px solid #f43f5e; padding: 16px; border-radius: 0 8px 8px 0;">
//       <p style="margin:0; font-size:14px; color:#9f1239; line-height:1.5;">
//         <strong>Refund Status:</strong> ${refundInfoText} If you would like to book a different time slot or specialist, please visit our platform or contact support directly.
//       </p>
//     </div>
//     `
//         : `
//     <div style="margin-top:35px; background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; border-radius: 0 8px 8px 0;">
//       <p style="margin:0; font-size:14px; color:#166534; line-height:1.5;">
//         <strong>Important Checklist:</strong> Please arrive at the clinic complex at least <strong>10 minutes before</strong> your scheduled time parameter for rapid onboarding processes.
//       </p>
//     </div>
//     `
//     }

//     <p style="margin-top:40px; color:#64748b; font-size:14px; line-height:1.5;">
//       Warm regards,<br>
//       <strong style="color:#0f172a;">Medinova Operations Team</strong>
//     </p>

//   </div>

//   <!-- Premium Dark Footer Bar -->
//   <div style="background:#0f172a; padding:20px; text-align:center; color:#94a3b8; font-size:13px; font-weight:500;">
//     &copy; 2026 Medinova Healthcare. All rights reserved.
//   </div>

// </div>

// </body>
// </html>
// `,
//     };

//     console.log("⚡ Sending mail payload via SMTP...");
//     const info = await transporter.sendMail(mailOptions);
//     console.log(`✅ EMAIL DELIVERED SUCCESSFULLY: ${info.messageId}`);
//     return true;
//   } catch (error) {
//     console.error(
//       "❌ NODEMAILER RUNTIME EXCEPTION INTERCEPTED:",
//       error.message || error,
//     );
//     return false;
//   }
// }

/////////////////////////////////////////////////////
