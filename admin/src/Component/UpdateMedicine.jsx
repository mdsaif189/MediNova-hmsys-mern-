import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LoaderPinwheel,
  CheckCircle,
  XCircle,
  RotateCcw,
  Ban,
  Save,
  FileEdit,
} from "lucide-react";

// Base API URL
const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api/medicines";

const hoverSpring = { type: "spring", stiffness: 300, damping: 5 };

const UpdateMedicine = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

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

  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        // Path: /api/medicines/:id
        const res = await fetch(`${API_BASE}/${id}`);

        if (!res.ok) throw new Error("Failed to fetch");

        const result = await res.json();
        if (result.success && result.data) {
          const d = result.data;
          setForm({
            medicineName: d.medicineName || "",
            formula: d.formula || "",
            dosage: d.dosage || "",
            expiryDate: d.expiryDate ? d.expiryDate.split("T")[0] : "",
            companyName: d.companyName || "",
            supplierName: d.supplierName || "",
            stockQuantity:
              d.stockQuantity !== undefined && d.stockQuantity !== null
                ? String(d.stockQuantity)
                : "",
            strips:
              d.strips !== undefined && d.strips !== null
                ? String(d.strips)
                : "",
            price: d.price || "",
            batchNumber: d.batchNumber || "",
          });
        }
      } catch (error) {
        console.error("Fetch error:", error);
        showToast("error", "Could not load medicine data");
      }
    };
    fetchMedicine();
  }, [id]);

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false }), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };

      // Dynamically calculate strips when stockQuantity changes
      if (name === "stockQuantity") {
        if (value === "") {
          updated.strips = "";
        } else {
          const stockNum = Number(value);
          if (!isNaN(stockNum)) {
            updated.strips = String(stockNum * 10);
          }
        }
      }

      return updated;
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Ensure fallback strips calculation if left blank upon submit
    const payload = {
      ...form,
      stockQuantity: form.stockQuantity === "" ? 0 : Number(form.stockQuantity),
      strips:
        form.strips === "" && form.stockQuantity !== ""
          ? Number(form.stockQuantity) * 10
          : Number(form.strips),
      price: form.price === "" ? 0 : Number(form.price),
    };

    try {
      // Path: /api/medicines/update/:id
      const res = await fetch(`${API_BASE}/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        showToast("success", "Medicine updated successfully!");
        setTimeout(() => navigate("/medicine-list"), 1000);
      } else {
        showToast("error", result.message || "Update failed");
        setLoading(false);
      }
    } catch (error) {
      showToast("error", "Server connection failed");
      setLoading(false);
    }
  };

  const resetFields = () => {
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
  };

  const formFields = [
    { name: "medicineName", label: "Medicine Name" },
    { name: "formula", label: "Formula" },
    { name: "dosage", label: "Dosage" },
    { name: "expiryDate", label: "Expiry Date", type: "date" },
    { name: "companyName", label: "Company Name" },
    { name: "supplierName", label: "Supplier Name" },
    { name: "stockQuantity", label: "Stock Quantity", type: "number" },
    { name: "strips", label: "Strips", type: "number" },
    { name: "price", label: "Price", type: "number" },
    { name: "batchNumber", label: "Batch Number" },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-4 mb-10"
      >
        <div className="p-3 rounded-full shadow-lg bg-linear-to-tl from-indigo-800 via-fuchsia-50 to-fuchsia-800 animate-pulse">
          <FileEdit className="text-zinc-800" size={28} />
        </div>

        <h1 className="flex items-center">
          {"Update Medicine".split("").map((char, i, arr) => (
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

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{
          scale: 1.01,
          boxShadow: "0px 0px 20px 5px rgba(217, 70, 239, 0.8)",
        }}
        transition={hoverSpring}
        className="max-w-4xl mx-auto bg-black/10 backdrop-blur-lg p-8 rounded-3xl border border-fuchsia-600 shadow-2xl"
      >
        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {formFields.map((field) => (
            <div key={field.name} className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-zinc-800 ml-1">
                {field.label}
              </label>
              <input
                type={field.type || "text"}
                name={field.name}
                placeholder={field.label}
                value={form[field.name] !== undefined ? form[field.name] : ""}
                onChange={handleInputChange}
                className="w-full p-4 rounded-full hover:bg-fuchsia-300 bg-fuchsia-200 border border-fuchsia-600 outline-none text-zinc-800 transition-all hover:scale-[1.02] focus:scale-[1.02]"
                required={field.name !== "strips"}
              />
            </div>
          ))}

          <div className="md:col-span-2 flex justify-between items-center mt-6">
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
                  <>
                    <Save size={18} /> Save Update
                  </>
                )}
              </span>
            </motion.button>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={resetFields}
                className="py-3 px-8 rounded-full font-bold cursor-pointer bg-cyan-500 text-white hover:bg-cyan-700 active:scale-85 transition-all hover:scale-105 flex items-center gap-2"
              >
                <RotateCcw size={18} /> Reset
              </button>
              <button
                type="button"
                onClick={() => navigate("/medicine-list")}
                className="py-3 px-8 rounded-full font-bold cursor-pointer bg-rose-500 text-white hover:bg-rose-700 active:scale-85 transition-all hover:scale-105 flex items-center gap-2"
              >
                <Ban size={18} /> Cancel
              </button>
            </div>
          </div>
        </form>
      </motion.div>

      {toast.show && (
        <div className="fixed top-30 right-10 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border-l-4 border-fuchsia-600 z-50">
          {toast.type === "success" ? (
            <CheckCircle className="text-fuchsia-600" />
          ) : (
            <XCircle className="text-rose-600" />
          )}
          <span className="font-semibold">{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default UpdateMedicine;
