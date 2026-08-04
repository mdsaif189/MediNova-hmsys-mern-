import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import DoctorPage from "../Components/DoctorPage";
import ServicePage from "../Components/ServicePage";

export default function Service() {
  return (
    <>
      <div className="bg-gradient-to-tl from-[#b397e7] via-[#ddc3f9] to-[#dcb5ff]">
        <Navbar />
        <ServicePage />
        <Footer />
      </div>
    </>
  );
}
