import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    owner: {
      type: String,
      required: true,
      index: true,
    },

    createdBy: {
      type: String,
      default: null,
      index: true,
    },

    // ===========================
    // Patient Information
    // ===========================
    patientName: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    age: {
      type: Number,
      default: null,
    },

    gender: {
      type: String,
      default: "",
    },

    // ===========================
    // Doctor Information
    // ===========================
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },

    doctorName: {
      type: String,
      default: "",
    },

    speciality: {
      type: String,
      default: "",
    },

    doctorImage: {
      url: {
        type: String,
        default: "",
      },

      publicId: {
        type: String,
        default: "",
      },
    },

    // ===========================
    // Appointment Information
    // ===========================
    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    token: {
      type: Number,
      default: null,
    },

    fees: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Canceled", "Rescheduled"],
      default: "Pending",
    },

    rescheduledTo: {
      date: String,
      time: String,
    },

    // ===========================
    // Payment
    // ===========================
    payment: {
      method: {
        type: String,
        enum: ["Cash", "Online"],
        default: "Cash",
      },

      status: {
        type: String,
        enum: ["Pending", "Paid", "Failed", "Refunded"],
        default: "Pending",
      },

      amount: {
        type: Number,
        default: 0,
      },

      providerId: {
        type: String,
        default: "",
      },

      meta: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
      },
    },

    sessionId: {
      type: String,
      default: null,
      index: true,
    },

    paidAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const Appointment =
  mongoose.models.Appointment ||
  mongoose.model("Appointment", appointmentSchema);

export default Appointment;
