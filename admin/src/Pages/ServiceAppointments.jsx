import React from "react";
import Navbar from "../Component/Navbar";
import ServiceAppointmentsPage from "../Component/ServiceAppointmentsPage";

export default function ServiceAppointments() {
  return (
    <div className="min-h-screen bg-radial-[at_bottom_right] from-fuchsia-400 via-fuchsia-50 to-purple-300 ">
      <Navbar />
      <ServiceAppointmentsPage />
    </div>
  );
}
