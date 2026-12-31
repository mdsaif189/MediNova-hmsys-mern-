import express from "express";
import cors from "cors";
import "dotenv/config";
import helmet from "helmet";
import compression from "compression";

import { clerkMiddleware } from '@clerk/express';
import { connectDB } from "./Config/db.js";
import doctorRouter from "./Routes/doctorRouter.js";
import serviceRouter from "./Routes/serviceRouter.js";
import appointmentRouter from "./Routes/appointmentRouter.js";
import serviceAppointmentRouter from "./Routes/serviceAppointmentRouter.js";
import medicineRouter from "./Routes/medicineRoutes.js";
import prescriptionRouter from "./Routes/prescriptionRoutes.js"; // <-- Added new prescription router

const app = express();

// Gracefully fallback to environmental allocations for production container deployments
const Port = process.env.PORT || 4000;

const allowedOrigins = [
  "https://medinova-users.vercel.app",
  "https://medinova-admin-tau.vercel.app"
];

// --- 1. Production Security & Performance Middleware ---
app.use(helmet()); // Secures HTTP headers against common web vulnerabilities
app.use(compression()); // Compresses responses to boost speed under high 100k concurrency

// --- 2. Core Parsing Middleware ---
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// --- 3. Advanced CORS Security Preflight Guard Hooks ---
app.use(cors({
  origin: function (origin, callback) {
    // Allow server-to-server requests or tool test runs (like Postman/Insomnia) where origin is undefined
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS restrictions"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 200 
}));

// --- 4. Global Auth Integration Middlewares ---
// This mounts Clerk context globally across ALL downstream endpoints safely.
app.use(clerkMiddleware()); 

// --- 5. Database Initialization Layer ---
connectDB();

// --- 6. Application Request Routers ---
app.use("/api/doctors", doctorRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/services", serviceRouter);
app.use("/api/appointments", appointmentRouter);
app.use("/api/service-appointments", serviceAppointmentRouter);
app.use("/api/medicines", medicineRouter);
app.use("/api/prescriptions", prescriptionRouter); // <-- Mounted new prescription route endpoint

// Base Health Check Route
app.get('/', (req, res) => {
  res.send("Hello, Server is fully operational!");
});

// --- 7. Execution Listener ---
app.listen(Port, () => {
  console.log(`Server is running safely at: http://localhost:${Port}`);
});





















// import express from "express";
// import cors from "cors";
// import "dotenv/config";
// import helmet from "helmet";
// import compression from "compression";

// import { clerkMiddleware } from '@clerk/express';
// import { connectDB } from "./Config/db.js";
// import doctorRouter from "./Routes/doctorRouter.js";
// import serviceRouter from "./Routes/serviceRouter.js";
// import appointmentRouter from "./Routes/appointmentRouter.js";
// import serviceAppointmentRouter from "./Routes/serviceAppointmentRouter.js";
// import medicineRouter from "./Routes/medicineRoutes.js";
// import prescriptionRouter from "./Routes/prescriptionRoutes.js"; // <-- Added new prescription router

// const app = express();

// // Gracefully fallback to environmental allocations for production container deployments
// const Port = process.env.PORT || 4000;

// const allowedOrigins = [
//   "https://medinova-users.vercel.app",
//   "https://medinova-admin-tau.vercel.app"
// ];

// // --- 1. Production Security & Performance Middleware ---
// app.use(helmet()); // Secures HTTP headers against common web vulnerabilities
// app.use(compression()); // Compresses responses to boost speed under high 100k concurrency

// // --- 2. Core Parsing Middleware ---
// app.use(express.json({ limit: "20mb" }));
// app.use(express.urlencoded({ limit: "20mb", extended: true }));

// // --- 3. Advanced CORS Security Preflight Guard Hooks ---
// app.use(cors({
//   origin: function (origin, callback) {
//     // Allow server-to-server requests or tool test runs (like Postman/Insomnia) where origin is undefined
//     if (!origin) return callback(null, true);
    
//     if (allowedOrigins.includes(origin)) {
//       return callback(null, true);
//     }
//     return callback(new Error("Not allowed by CORS restrictions"));
//   },
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   optionsSuccessStatus: 200 
// }));

// // --- 4. Global Auth Integration Middlewares ---
// // This mounts Clerk context globally across ALL downstream endpoints safely.
// app.use(clerkMiddleware()); 

// // --- 5. Database Initialization Layer ---
// connectDB();

// // --- 6. Application Request Routers ---
// app.use("/api/doctors", doctorRouter);
// import express from "express";
// import cors from "cors";
// import "dotenv/config";
// import helmet from "helmet";
// import compression from "compression";

// import { clerkMiddleware } from '@clerk/express';
// import { connectDB } from "./Config/db.js";
// import doctorRouter from "./Routes/doctorRouter.js";
// import serviceRouter from "./Routes/serviceRouter.js";
// import appointmentRouter from "./Routes/appointmentRouter.js";
// import serviceAppointmentRouter from "./Routes/serviceAppointmentRouter.js";
// import medicineRouter from "./Routes/medicineRoutes.js";
// import prescriptionRouter from "./Routes/prescriptionRoutes.js"; // <-- Added new prescription router

// const app = express();

// // Gracefully fallback to environmental allocations for production container deployments
// const Port = process.env.PORT || 4000;

// const allowedOrigins = [
//   "https://medinova-users.vercel.app",
//   "https://medinova-admin-tau.vercel.app"
// ];

// // --- 1. Production Security & Performance Middleware ---
// app.use(helmet()); // Secures HTTP headers against common web vulnerabilities
// app.use(compression()); // Compresses responses to boost speed under high 100k concurrency

// // --- 2. Core Parsing Middleware ---
// app.use(express.json({ limit: "20mb" }));
// app.use(express.urlencoded({ limit: "20mb", extended: true }));

// // --- 3. Advanced CORS Security Preflight Guard Hooks ---
// app.use(cors({
//   origin: function (origin, callback) {
//     // Allow server-to-server requests or tool test runs (like Postman/Insomnia) where origin is undefined
//     if (!origin) return callback(null, true);
    
//     if (allowedOrigins.includes(origin)) {
//       return callback(null, true);
//     }
//     return callback(new Error("Not allowed by CORS restrictions"));
//   },
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   optionsSuccessStatus: 200 
// }));

// // --- 4. Global Auth Integration Middlewares ---
// // This mounts Clerk context globally across ALL downstream endpoints safely.
// app.use(clerkMiddleware()); 

// // --- 5. Database Initialization Layer ---
// connectDB();

// // --- 6. Application Request Routers ---
// app.use("/api/doctors", doctorRouter);
// app.use("/api/doctor", doctorRouter);
// app.use("/api/services", serviceRouter);
// app.use("/api/appointments", appointmentRouter);
// app.use("/api/service-appointments", serviceAppointmentRouter);
// app.use("/api/medicines", medicineRouter);
// app.use("/api/prescriptions", prescriptionRouter); // <-- Mounted new prescription route endpoint

// // Base Health Check Route
// app.get('/', (req, res) => {
//   res.send("Hello, Server is fully operational!");
// });

// // --- 7. Execution Listener ---
// app.listen(Port, () => {
//   console.log(`Server is running safely at: http://localhost:${Port}`);
// });
// app.use("/api/services", serviceRouter);
// app.use("/api/appointments", appointmentRouter);
// app.use("/api/service-appointments", serviceAppointmentRouter);
// app.use("/api/medicines", medicineRouter);
// app.use("/api/prescriptions", prescriptionRouter); // <-- Mounted new prescription route endpoint

// // Base Health Check Route
// app.get('/', (req, res) => {
//   res.send("Hello, Server is fully operational!");
// });

// // --- 7. Execution Listener ---
// app.listen(Port, () => {
//   console.log(`Server is running safely at: http://localhost:${Port}`);
// });
