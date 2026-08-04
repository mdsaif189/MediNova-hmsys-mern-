import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    medicineName: { type: String, required: true, trim: true },
    formula: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    expiryDate: { type: Date, required: true },
    companyName: { type: String, required: true, trim: true },
    supplierName: { type: String, required: true, trim: true },
    stockQuantity: { type: Number, required: true, default: 0 },
    strips: {
      type: Number,
      default: function () {
        return this.stockQuantity ? this.stockQuantity * 10 : 0;
      },
    },
    price: { type: Number, required: true },
    batchNumber: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

// --- INDEXES ---

// 1. Unique index for constraint
medicineSchema.index(
  { medicineName: 1, dosage: 1, batchNumber: 1, expiryDate: 1 },
  { unique: true },
);

// 2. Performance indexes for Search
// Indexing these allows MongoDB to find medicines by name, formula,
// or batch number instantly without scanning the whole database.
medicineSchema.index({
  medicineName: "text",
  formula: "text",
  companyName: "text",
});

// 3. Performance index for Sorting
// Crucial for the .sort({ createdAt: -1 }) you are using in getAllMedicines
medicineSchema.index({ createdAt: -1 });

const Medicine =
  mongoose.models.Medicine || mongoose.model("Medicine", medicineSchema);

export default Medicine;
