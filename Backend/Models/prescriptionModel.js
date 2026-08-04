import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true,
      trim: true,
    },
    patientEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    patientPhone: {
      type: String,
      trim: true,
      default: "",
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },
    medicines: [
      {
        medicineId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Medicine",
          default: null,
        },
        medicineName: {
          type: String,
          required: true,
        },
        formula: {
          type: String,
          default: "",
        },
        dosage: {
          type: String,
          default: "",
        },
        timing: {
          type: String,
          default: "",
        },
      },
    ],
    frequency: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Prescription = mongoose.models.Prescription || mongoose.model("Prescription", prescriptionSchema);

export default Prescription;