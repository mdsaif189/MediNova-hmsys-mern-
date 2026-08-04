import React from "react";
import Navbar from "../Component/Navbar";
import MedicineInventoryPage from "../Component/MedicineInventoryPage";

export default function Medicine() {
  return (
    <div className="min-h-screen bg-radial-[at_bottom_right] from-fuchsia-400 via-black/20 to-purple-300 ">
      <Navbar />
      <MedicineInventoryPage />
    </div>
  );
}
