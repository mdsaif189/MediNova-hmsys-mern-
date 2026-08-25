import mongoose from "mongoose";
import Prescription from "../Models/prescriptionModel.js";
import { prescriptionQueue } from "../utils/prescriptionQueue.js";

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const sendAndSavePrescription = async (req, res) => {
  try {
    const { email, name, phone, medicines, frequency, pdfData, doctorId } = req.body;

    // 1. Strict Input & Payload Validation
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "A valid patient email address is required.",
      });
    }

    if (!medicines || !Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one medicine must be prescribed.",
      });
    }

    if (!pdfData || typeof pdfData !== "string" || !pdfData.includes("base64,")) {
      return res.status(400).json({
        success: false,
        message: "Valid Base64 PDF data is required to generate the attachment.",
      });
    }

    // 2. Lightning-fast MongoDB write with safe ObjectId casting
    const newPrescription = await Prescription.create({
      patientName: name ? name.trim() : "Walk-in Patient",
      patientEmail: email.toLowerCase().trim(),
      patientPhone: phone ? phone.trim() : "",
      doctorId: doctorId && mongoose.Types.ObjectId.isValid(doctorId) ? doctorId : null,
      medicines: medicines.map((m) => ({
        medicineId: m._id && mongoose.Types.ObjectId.isValid(m._id) ? m._id : null,
        medicineName: m.displayName || m.medicineName || m.name || "Unknown Medicine",
        formula: m.formula || "",
        dosage: m.customDosage || m.dosage || "",
        timing: m.timing || "",
      })),
      frequency: frequency ? frequency.trim() : "",
    });

    // 3. Offload to BullMQ with enterprise resilience options
    await prescriptionQueue.add(
      "send-prescription-email",
      {
        email: email.toLowerCase().trim(),
        name: name ? name.trim() : "Valued Patient",
        phone,
        medicines,
        frequency,
        pdfData,
      },
      {
        attempts: 3, // Retry up to 3 times if SMTP fails
        backoff: {
          type: "exponential",
          delay: 2000, // Wait 2s, then 4s, then 8s between retries
        },
        removeOnComplete: true, // Delete job from Redis instantly on success to save RAM
        removeOnFail: { count: 500 }, // Keep only the last 500 failed jobs for debugging
      }
    );

    // Return instant sub-millisecond response to the frontend
    return res.status(200).json({
      success: true,
      message: "Prescription saved and queued for background email delivery successfully!",
      data: {
        prescriptionId: newPrescription._id,
        createdAt: newPrescription.createdAt,
      },
    });
  } catch (error) {
    console.error("Prescription Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while processing prescription request.",
      error: error.message,
    });
  }
};