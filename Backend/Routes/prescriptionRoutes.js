import express from "express";
import { sendAndSavePrescription } from "../controllers/prescriptionController.js";

const router = express.Router();

// POST /api/prescriptions/send
router.post("/send", sendAndSavePrescription);

export default router;
