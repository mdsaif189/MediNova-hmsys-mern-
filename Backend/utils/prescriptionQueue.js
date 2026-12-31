import { Queue, Worker } from "bullmq";
import nodemailer from "nodemailer";

const hasRedisUrl = Boolean(process.env.REDIS_URL);

const baseRedisOpts = {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  connectTimeout: 8000,
  keepAlive: 10000,
  tls: {},
};

const connection = hasRedisUrl
  ? {
      url: process.env.REDIS_URL,
      ...baseRedisOpts,
    }
  : {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT) || 6379,
      username: process.env.REDIS_USERNAME || "default",
      password: process.env.REDIS_PASSWORD,
      ...baseRedisOpts,
    };

export const prescriptionQueue = new Queue("prescription-queue", {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: true,
    removeOnFail: { count: 500 },
  },
});

prescriptionQueue.on("error", (err) => {
  console.error("[BullMQ Queue Error]:", err.message);
});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  pool: true,
  maxConnections: 3,
  maxMessages: 100,
});

export const startPrescriptionWorker = () => {
  const worker = new Worker(
    "prescription-queue",
    async (job) => {
      const { email, name, pdfData } = job.data;

      const base64Content = pdfData.includes(";base64,")
        ? pdfData.split(";base64,").pop()
        : pdfData;
      const pdfBuffer = Buffer.from(base64Content, "base64");

      await transporter.sendMail({
        from: `"Medinova Healthcare Suite" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your Official Medical Prescription - Medinova Clinic",
        html: `
          <div style="font-family:Segoe UI,Tahoma,sans-serif;max-width:600px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;">
            <div style="background:linear-gradient(135deg,#0ea5e9,#2563eb);padding:28px;color:#fff;text-align:center;">
              <h1 style="margin:0;font-size:24px;">Medinova Clinic</h1>
              <p style="margin:6px 0 0;opacity:0.9;">Official Digital Medical Prescription</p>
            </div>
            <div style="padding:28px;color:#334155;line-height:1.6;">
              <h2 style="margin-top:0;font-size:19px;">Hello, ${name || "Valued Patient"}</h2>
              <p>Your official medical prescription is attached as a PDF document.</p>
            </div>
          </div>
        `,
        attachments: [
          {
            filename: `Prescription_${name ? name.replace(/\s+/g, "_") : "Patient"}.pdf`,
            content: pdfBuffer,
            contentType: "application/pdf",
          },
        ],
      });

      console.log(`[Email Success] Dispatched prescription to ${email}`);
      return { success: true, email };
    },
    {
      connection,
      concurrency: 3,
      limiter: { max: 10, duration: 1000 },
    }
  );

  worker.on("completed", (job) => {
    console.log(`[Queue] Job ${job.id} completed.`);
  });

  worker.on("failed", (job, err) => {
    console.error(`[Queue Error] Job ${job?.id} failed:`, err.message);
  });

  worker.on("error", (err) => {
    console.error("[BullMQ Worker Error]:", err.message);
  });

  return worker;
};

export default prescriptionQueue;


















// import { Queue, Worker } from "bullmq";
// import nodemailer from "nodemailer";

// // Secure cloud Redis configuration for Upstash
// const connection = {
//   host: process.env.REDIS_HOST,
//   port: Number(process.env.REDIS_PORT) || 6379,
//   username: "default",
//   password: process.env.REDIS_PASSWORD,
//   tls: {}, // Required for secure cloud Redis connections
// };

// // Create the BullMQ prescription queue
// export const prescriptionQueue = new Queue("prescription-queue", { connection });

// // Configure Nodemailer transporter with aggressive connection reuse for instant speed
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
//   pool: true,
//   maxConnections: 10, // Increased to handle bursts instantly
//   maxMessages: Infinity,
// });

// // Define the high-performance background worker
// const worker = new Worker(
//   "prescription-queue",
//   async (job) => {
//     const { email, name, phone, medicines, frequency, pdfData } = job.data;

//     // Fast Base64 Buffer Conversion
//     const base64Content = pdfData.includes(";base64,") ? pdfData.split(";base64,").pop() : pdfData;
//     const pdfBuffer = Buffer.from(base64Content, "base64");

//     const mailOptions = {
//       from: `"Medinova Healthcare Suite" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject: `Your Official Medical Prescription - Medinova Clinic`,
//       html: `
//         <!DOCTYPE html>
//         <html>
//         <head>
//           <meta charset="utf-8">
//           <meta name="viewport" content="width=device-width, initial-scale=1.0">
//           <title>Medical Prescription</title>
//         </head>
//         <body style="margin: 0; padding: 0; background-color: #f4f7f6; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
//           <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed; background-color: #f4f7f6; padding: 40px 0;">
//             <tr>
//               <td align="center">
//                 <table border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);">
                  
//                   <!-- Gradient Header Banner -->
//                   <tr>
//                     <td align="center" style="background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%); padding: 35px 20px; color: #ffffff;">
//                       <h1 style="margin: 0; font-size: 26px; font-weight: 700; letter-spacing: 0.5px;">Medinova Clinic</h1>
//                       <p style="margin: 8px 0 0 0; font-size: 15px; opacity: 0.9;">Official Digital Medical Prescription</p>
//                     </td>
//                   </tr>

//                   <!-- Main Content Body -->
//                   <tr>
//                     <td style="padding: 40px 30px; color: #334155;">
//                       <h2 style="margin: 0 0 15px 0; font-size: 20px; color: #1e293b;">Hello, ${name || "Valued Patient"}</h2>
//                       <p style="margin: 0 0 25px 0; font-size: 15px; line-height: 1.6; color: #475569;">
//                         Thank you for visiting Medinova Healthcare Suite. Your official medical prescription has been generated by your doctor and is securely attached to this email as a PDF document.
//                       </p>

//                       <!-- Highlight Box -->
//                       <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f8fafc; border-left: 4px solid #2563eb; border-radius: 4px; margin-bottom: 25px;">
//                         <tr>
//                           <td style="padding: 15px 20px; font-size: 14px; color: #334155; line-height: 1.5;">
//                             <strong>Note:</strong> Please download the attached PDF to view your complete medicine schedule, dosage details, and doctor's instructions. Keep it saved for your follow-up visits.
//                           </td>
//                         </tr>
//                       </table>

//                       <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569;">
//                         If you have any questions or experience adverse reactions to any prescribed medication, please contact the clinic immediately.
//                       </p>
//                     </td>
//                   </tr>

//                   <!-- Footer Section -->
//                   <tr>
//                     <td align="center" style="background-color: #f8fafc; padding: 20px 30px; border-top: 1px solid #e2e8f0; color: #94a3b8; font-size: 13px;">
//                       <p style="margin: 0 0 5px 0;">&copy; ${new Date().getFullYear()} Medinova Healthcare Suite. All rights reserved.</p>
//                       <p style="margin: 0;">This is an automated system message. Please do not reply directly to this email.</p>
//                     </td>
//                   </tr>

//                 </table>
//               </td>
//             </tr>
//           </table>
//         </body>
//         </html>
//       `,
//       attachments: [
//         {
//           filename: `Prescription_${name ? name.replace(/\s+/g, "_") : "Patient"}.pdf`,
//           content: pdfBuffer,
//           contentType: "application/pdf",
//         },
//       ],
//     };

//     try {
//       // Execute delivery immediately and trap any silent errors
//       await transporter.sendMail(mailOptions);
//       console.log(`[Instant Email Success] Dispatched prescription to ${email}`);
//       return { success: true, email };
//     } catch (smtpError) {
//       console.error(`[SMTP Dispatch Error for ${email}]:`, smtpError.message);
//       throw smtpError; // Throws cleanly so BullMQ can handle precise retries if needed
//     }
//   },
//   { 
//     connection,
//     concurrency: 10, // Process multiple emails simultaneously
//     limiter: {
//       max: 30,
//       duration: 1000, // Prevent rate-limit bottlenecks while maximizing throughput
//     }
//   }
// );

// worker.on("completed", (job) => {
//   console.log(`[Queue] Job ID ${job.id} completed instantly.`);
// });

// worker.on("failed", (job, err) => {
//   console.error(`[Queue Error] Job ID ${job?.id} failed:`, err.message);
// });

// export default worker;
