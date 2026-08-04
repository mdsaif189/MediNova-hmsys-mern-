// import express from "express";
// import multer from "multer";

// import {
//   createDoctor,
//   deleteDoctor,
//   doctorLogin,
//   getDoctorById,
//   getDoctors,
//   toggleAvailability,
//   updateDoctor,
// } from "../Controllers/doctorController.js";

// import doctorAuth from "../Middlewares/doctorAuth.js";

// const upload = multer({ dest: "temp/" });

// const doctorRouter = express.Router();

// // for login

// doctorRouter.get("/", getDoctors);
// doctorRouter.post("/login", doctorLogin);

// // for creating

// doctorRouter.get("/:id", getDoctorById);
// doctorRouter.post("/", upload.single("image"), createDoctor);

// // after Login

// doctorRouter.put("/:id", doctorAuth, upload.single("image"), updateDoctor);
// doctorRouter.post("/:id/toggle-availability", doctorAuth, toggleAvailability);
// doctorRouter.delete("/:id", deleteDoctor);

// export default doctorRouter;

import express from "express";
// 1. 🌟 This brings in your clean, bug-fixed custom storage configuration
import upload from "../Middlewares/multer.js";

import {
  createDoctor,
  deleteDoctor,
  doctorLogin,
  getDoctorById,
  getDoctors,
  toggleAvailability,
  updateDoctor,
} from "../Controllers/doctorController.js";

import doctorAuth from "../Middlewares/doctorAuth.js";

const doctorRouter = express.Router();

// --- Public Routes ---
doctorRouter.get("/", getDoctors);
doctorRouter.post("/login", doctorLogin);
doctorRouter.get("/:id", getDoctorById);

// --- Admin / Creation Routes ---
doctorRouter.post("/", upload.single("image"), createDoctor);

// --- Authenticated Doctor Actions ---
// 2. 🌟 These routes now cleanly run your custom destination and validation engines!
doctorRouter.put("/:id", doctorAuth, upload.single("image"), updateDoctor);
doctorRouter.post("/:id/toggle-availability", doctorAuth, toggleAvailability);
doctorRouter.delete("/:id", deleteDoctor);

export default doctorRouter;
