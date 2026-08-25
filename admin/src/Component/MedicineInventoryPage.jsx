import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  RefreshCw,
  Trash2,
  Edit,
  Loader,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const styles = {
  pageContainer: "min-h-screen font-serif p-4 sm:p-6 bg-black/3",
  inputBase:
    "p-3 rounded-full border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
};

const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api";

export default function MedicineInventoryPage() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const navigate = useNavigate();

  const isLowStock = (quantity) => quantity <= 10;
  const isExpiringSoon = (expiryDate) => {
    const exp = new Date(expiryDate);
    const now = new Date();
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setDate(now.getDate() + 90);
    return exp >= now && exp <= threeMonthsFromNow;
  };

  const fetchMedicines = async (page = 1) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE}/medicines/all?page=${page}&limit=50`,
      );
      const result = await response.json();
      if (result.success) {
        setMedicines(result.data);
        setTotalPages(result.pagination.totalPages);
        setTotalItems(result.pagination.totalItems);
        setCurrentPage(result.pagination.currentPage);
      }
    } catch (error) {
      console.error("Failed to fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteMedicine = async (id) => {
    if (window.confirm("Are you sure you want to delete this medicine?")) {
      await fetch(`${API_BASE}/medicines/delete/${id}`, { method: "DELETE" });
      fetchMedicines(currentPage);
    }
  };

  useEffect(() => {
    fetchMedicines(currentPage);
  }, [currentPage]);

  // Filtered list based on search state
  const filteredMedicines = medicines.filter((med) => {
    const searchTerm = search.toLowerCase();

    // Extract year from expiryDate safely if it exists
    const expiryYear = med.expiryDate
      ? new Date(med.expiryDate).getFullYear().toString()
      : "";

    // Ensure all fields are converted to strings for accurate matching
    return (
      med.medicineName?.toLowerCase().includes(searchTerm) ||
      med.formula?.toLowerCase().includes(searchTerm) ||
      med.batchNumber?.toLowerCase().includes(searchTerm) ||
      med.dosage?.toLowerCase().includes(searchTerm) ||
      med.stockQuantity?.toString().includes(searchTerm) ||
      med.strips?.toString().includes(searchTerm) ||
      med.price?.toString().includes(searchTerm) ||
      expiryYear.includes(searchTerm)
    );
  });

  return (
    <div className={styles.pageContainer}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="animate-pulse text-4xl font-bold bg-gradient-to-bl from-fuchsia-900 via-violet-700 to-pink-500 bg-clip-text text-transparent">
            Medicine Inventory
          </h1>
          <p className="text-zinc-600 mt-2 font-medium">
            Manage your stock and track expiries.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-fuchsia-200 border border-fuchsia-600 px-6 py-2 rounded-full font-semibold text-zinc-900 shadow-sm">
            Total: {totalItems}
          </div>
          <motion.button
            onClick={() => fetchMedicines(currentPage)}
            className="active:scale-80 p-3 rounded-full bg-fuchsia-200 border border-fuchsia-600 hover:bg-fuchsia-400 cursor-pointer hover:scale-[1.04] transition-transform duration-300 text-zinc-900"
          >
            <RefreshCw size={20} />
          </motion.button>
        </div>
      </div>

      {/* Search Bar */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="mb-8 w-full md:w-[20%]"
      >
        <input
          type="text"
          placeholder="Search inventory..."
          className={styles.inputBase}
          onChange={(e) => setSearch(e.target.value)}
        />
      </motion.div>

      {/* Table Section */}
      <div className="overflow-x-auto no-scrollbar rounded-3xl border border-fuchsia-400/70 shadow-2xl bg-black/20 backdrop-blur-md">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white">
              {[
                "Medicine",
                "Batch",
                "Dosage",
                "Expiry",
                "Stock",
                "Strips",
                "Price",
                "Company",
                "Supplier",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="p-4 text-sm font-semibold uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="10"
                  className="p-10 text-center text-zinc-800 font-bold"
                >
                  <Loader size={20} className="animate-spin inline mr-2" />{" "}
                  Loading...
                </td>
              </tr>
            ) : (
              filteredMedicines.map((med, index) => {
                const isAlert =
                  isLowStock(med.stockQuantity) ||
                  isExpiringSoon(med.expiryDate);
                return (
                  <motion.tr
                    key={med._id}
                    whileHover={{ scale: 1.01, zIndex: 10 }}
                    className={`${index % 2 === 0 ? "bg-fuchsia-200" : "bg-fuchsia-300"} 
                  ${isAlert ? "!bg-rose-400" : " cursor-pointer hover:bg-fuchsia-400"} border-b border-fuchsia-400 transition-colors duration-300`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-zinc-900">
                        {med.medicineName}
                      </div>
                      <div className="text-zinc-700 text-sm">{med.formula}</div>
                    </td>
                    <td className="p-4 text-zinc-800 font-medium">
                      {med.batchNumber}
                    </td>
                    <td className="p-4 text-zinc-800">{med.dosage}</td>
                    <td className="p-4 font-bold text-zinc-800">
                      {new Date(med.expiryDate).toLocaleDateString()}
                    </td>
                    <td className="p-4 font-bold text-lime-700">
                      {med.stockQuantity}
                    </td>
                    <td className="p-4 font-bold text-zinc-800">
                      {med.strips || "N/A"}
                    </td>
                    <td className="p-4 font-bold text-rose-700">
                      ₹{med.price}
                    </td>
                    <td className="p-4 text-blue-800">{med.companyName}</td>
                    <td className="p-4 text-zinc-800">{med.supplierName}</td>
                    <td className="p-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            navigate(`/update-medicine/${med._id}`)
                          }
                          className="p-3 hover:scale-[1.03] transition-transform duration-300 cursor-pointer hover:bg-emerald-800 active:scale-85 rounded-full bg-emerald-500 text-white shadow-md"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => deleteMedicine(med._id)}
                          className="p-3 active:scale-85 hover:scale-[1.03] transition-transform duration-300 cursor-pointer rounded-full bg-rose-500 text-white hover:bg-rose-800 shadow-md"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex justify-center items-center py-6">
        <div className="flex items-center gap-4 bg-fuchsia-200 px-1 py-2 rounded-full border border-fuchsia-600">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="p-1 hover:bg-fuchsia-700 cursor-pointer rounded-full active:scale-80 "
          >
            <ChevronLeft size={20} />
          </button>
          <span className="font-bold text-fuchsia-900">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="p-1 hover:bg-fuchsia-700 cursor-pointer rounded-full active:scale-80"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
