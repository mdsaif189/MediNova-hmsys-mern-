import React from "react";
import Navbar from "../Component/Navbar";
import AppointmentsPage from "../Component/AppointmentsPage";

export default function () {
  return (
    <div className="min-h-screen  bg-linear-to-br from-fuchsia-300 via-fuchsia-50 to-purple-500">
      <Navbar />
      <AppointmentsPage />
    </div>
  );
}
