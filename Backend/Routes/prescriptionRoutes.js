import express from "express";
import { sendAndSavePrescription } from "../Controllers/prescriptionController.js";

const router = express.Router();

// POST /api/prescriptions/send
router.post("/send", sendAndSavePrescription);

export default router;
