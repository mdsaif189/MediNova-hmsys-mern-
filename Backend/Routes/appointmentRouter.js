import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import {
  cancelAppointment,
  confirmPayment,
  createAppointment,
  getAppointments,
  getAppointmentsByDoctor,
  getAppointmentsByPatient,
  getRegisteredUserCount,
  getStats,
  updateAppointment,
} from "../Controllers/appointmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.use((req, res, next) => {
  console.log(`🔥 Incoming Request: ${req.method} ${req.url}`);
  next();
});

appointmentRouter.get("/", getAppointments);
appointmentRouter.get("/confirm", confirmPayment);
appointmentRouter.get("/status/completed", (req, res) => {
  req.query.status = "completed";
  return getAppointments(req, res);
});
appointmentRouter.get("/stats/summary", getStats);

// Authentic Routes
appointmentRouter.post(
  "/",
  clerkMiddleware(),
  requireAuth(),
  createAppointment,
);
appointmentRouter.get(
  "/me",
  clerkMiddleware(),
  requireAuth(),
  getAppointmentsByPatient,
);

appointmentRouter.get("/doctor/:doctorId", getAppointmentsByDoctor);
appointmentRouter.post("/:id/cancel", cancelAppointment);

appointmentRouter.get("/patients/count", getRegisteredUserCount);
appointmentRouter.put("/:id", updateAppointment);

export default appointmentRouter;










// import express from "express";
// import { clerkMiddleware, requireAuth } from "@clerk/express";
// import {
//   cancelAppointment,
//   confirmPayment,
//   createAppointment,
//   getAppointments,
//   getAppointmentsByDoctor,
//   getAppointmentsByPatient,
//   getRegisteredUserCount,
//   getStats,
//   updateAppointment,
// } from "../Controllers/appointmentController.js";

// const appointmentRouter = express.Router();

// appointmentRouter.use((req, res, next) => {
//   console.log(`🔥 Incoming Request: ${req.method} ${req.url}`);
//   next();
// });

// appointmentRouter.get("/", getAppointments);
// appointmentRouter.get("/confirm", confirmPayment);
// appointmentRouter.get("/stats/summary", getStats);

// // Authentic Routes

// appointmentRouter.post(
//   "/",
//   clerkMiddleware(),
//   requireAuth(),
//   createAppointment,
// );
// appointmentRouter.get(
//   "/me",
//   clerkMiddleware(),
//   requireAuth(),
//   getAppointmentsByPatient,
// );

// appointmentRouter.get("/doctor/:doctorId", getAppointmentsByDoctor);
// appointmentRouter.post("/:Id/cancel", cancelAppointment);

// appointmentRouter.get("/patients/count", getRegisteredUserCount);
// appointmentRouter.put("/:id", updateAppointment);

// export default appointmentRouter;
