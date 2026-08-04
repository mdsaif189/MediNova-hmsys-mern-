import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import DoctorPage from "../Components/DoctorPage";

export default function Doctors() {
  return (
    <>
      <div className="bg-gradient-to-bl from-[#b38cfa] via-[#ddc3f9] to-[#bd83f0]">
        <Navbar />
        <DoctorPage />
        <Footer />
      </div>
    </>
  );
}
