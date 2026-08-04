import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import {
  confirmServicePayment,
  createServiceAppointment,
  getServiceAppointmentById,
  getServiceAppointmentsByPatient, // Pluralized to match your controller update
  getServiceAppointments,
  getServiceAppointmentStats,
  updateServiceAppointment,
  cancelServiceAppointment,
} from "../Controllers/serviceAppointmentController.js";

const serviceAppointmentRouter = express.Router();

// --- 1. STATIC GET ROUTES (Kept at the top to prevent wildcard matching) ---
serviceAppointmentRouter.get("/", getServiceAppointments);
serviceAppointmentRouter.get("/confirm", confirmServicePayment);
serviceAppointmentRouter.get("/stats/summary", getServiceAppointmentStats);

// --- 2. PROTECTED AUTH USER ROUTES ---
serviceAppointmentRouter.post(
  "/",
  clerkMiddleware(),
  requireAuth(),
  createServiceAppointment
);

serviceAppointmentRouter.get(
  "/me",
  clerkMiddleware(),
  requireAuth(),
  getServiceAppointmentsByPatient 
);

// --- 3. DYNAMIC PARAMETER ROUTES (Kept at the bottom) ---

serviceAppointmentRouter.get("/:id", getServiceAppointmentById);
serviceAppointmentRouter.put("/:id", updateServiceAppointment);
serviceAppointmentRouter.post("/:id/cancel", cancelServiceAppointment);

export default serviceAppointmentRouter;