import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ClipboardPlus,
  CheckCircle,
  XCircle,
  LoaderPinwheel,
} from "lucide-react";

// --- API Helper ---
const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api";


const saveMedicineToBackend = async (formData) => {
  // Logic: Calculate strips if empty (stock * 10)
  const dataToSubmit = {
    ...formData,
    strips: formData.strips ? formData.strips : formData.stockQuantity * 10,
  };

  const response = await fetch(`${API_BASE}/medicines/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dataToSubmit),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to add medicine");
  }
  return data;
};

// --- Component ---
export default function AddMedicinePage() {
  const [form, setForm] = useState({
    medicineName: "",
    formula: "",
    dosage: "",
    expiryDate: "",
    companyName: "",
    supplierName: "",
    stockQuantity: "",
    strips: "",
    price: "",
    batchNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const springConfig = { type: "spring", stiffness: 120, damping: 15 };
  const hoverSpring = { type: "spring", stiffness: 300, damping: 5 };

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: "", message: "" }), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await saveMedicineToBackend(form);
      showToast("success", "Medicine added successfully!");
      setForm({
        medicineName: "",
        formula: "",
        dosage: "",
        expiryDate: "",
        companyName: "",
        supplierName: "",
        stockQuantity: "",
        strips: "",
        price: "",
        batchNumber: "",
      });
    } catch (error) {
      showToast("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const formFields = [
    { name: "medicineName", label: "Medicine Name" },
    { name: "formula", label: "Formula" },
    { name: "dosage", label: "Dosage" },
    { name: "companyName", label: "Company Name" },
    { name: "supplierName", label: "Supplier Name" },
    { name: "batchNumber", label: "Batch Number" },
    { name: "expiryDate", label: "Expiry Date", type: "date" },
    { name: "stockQuantity", label: "Stock Quantity", type: "number" },
    { name: "strips", label: "Strips (Optional)", type: "number" },
    { name: "price", label: "Price", type: "number" },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Centered Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springConfig}
        className="flex items-center justify-center gap-4 mb-10"
      >
        <div className="p-3 rounded-full animate-pulse shadow-lg bg-linear-to-bl from-indigo-800 via-fuchsia-50 to-fuchsia-800">
          <ClipboardPlus className="text-zinc-800" size={28} />
        </div>
        <h1 className="flex items-center">
          {"Add New Medicine".split("").map((char, i, arr) => (
            <span
              key={i}
              className="text-2xl md:text-3xl font-extrabold bg-gradient-to-br from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-text-sequence"
              style={{
                "--in": `${i * 0.08}s`,
                "--out": `${(arr.length - 1 - i) * 0.08}s`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
      </motion.div>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{
          scale: 1.01,
          boxShadow: "0px 0px 20px 5px rgba(217, 70, 239, 0.8)",
        }}
        transition={hoverSpring}
        className="max-w-4xl mx-auto bg-black/5 backdrop-blur-lg p-8 rounded-3xl border border-fuchsia-600 shadow-2xl"
      >
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {formFields.map((field) => (
            <div key={field.name} className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-zinc-800 ml-1">
                {field.label}
              </label>
              <motion.input
                transition={hoverSpring}
                type={field.type || "text"}
                value={form[field.name]}
                onChange={(e) =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
                className="w-full hover:scale-[1.04] transition-transform duration-300 hover:bg-fuchsia-300 p-4 rounded-full bg-fuchsia-200 border border-fuchsia-500 focus:bg-fuchsia-300 focus:border-fuchsia-500 focus:shadow-[0_0_15px_rgba(236,72,153,0.5)] outline-none transition-all text-zinc-800"
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                required={field.name !== "strips"}
              />
            </div>
          ))}

          <div className="md:col-span-2 flex flex-wrap justify-center gap-4 mt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.75 }}
              type="submit"
              disabled={loading}
              className="relative group overflow-hidden rounded-full border-1 border-fuchsia-600 py-3 px-8 text-md font-bold cursor-pointer duration-300 bg-linear-to-l from-fuchsia-600 to-fuchsia-300"
            >
              <span className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150 transition-transform duration-800 ease-in-out z-0"></span>
              <span className="relative text-black flex items-center gap-2 group-hover:text-white z-10 transition-colors duration-500">
                {loading ? (
                  <LoaderPinwheel className="animate-spin" />
                ) : (
                  "Save Medicine Details"
                )}
              </span>
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Toast */}
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-30 right-10 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border-l-4 border-fuchsia-600 z-50"
        >
          {toast.type === "success" ? (
            <CheckCircle className="text-fuchsia-600" />
          ) : (
            <XCircle className="text-rose-600" />
          )}
          <span className="font-semibold">{toast.message}</span>
        </motion.div>
      )}
    </div>
  );
}
