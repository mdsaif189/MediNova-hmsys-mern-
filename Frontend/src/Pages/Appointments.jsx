import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AppointmentPage from "../Components/AppointmentPage";

export default function Appointments() {
  return (
    <div className=" min-h-screen bg-radial-[at_right] from-purple-500/40 via-black/10 to-violet-400">
      <Navbar />

      <AppointmentPage />

      <Footer />
    </div>
  );
}
