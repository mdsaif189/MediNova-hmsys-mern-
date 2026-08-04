import mongoose from "mongoose";

const tokenCounterSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, required: true },
  date: {
    type: String,
    required: true,
  }, // Format: "YYYY-MM-DD"

  currentToken: { type: Number, default: 0 },
});

tokenCounterSchema.index({ doctorId: 1, date: 1 }, { unique: true });

export default mongoose.model("TokenCounter", tokenCounterSchema);
