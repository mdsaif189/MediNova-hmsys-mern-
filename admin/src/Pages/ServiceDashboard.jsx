import React from "react";
import Navbar from "../Component/Navbar";
import ServiceDashboardPage from "../Component/ServiceDashboardPage";

export default function ServiceDashboard() {
  return (
    <div className="min-h-screen bg-radial-[at_top] from-fuchsia-300 via-fuchsia-50 to-purple-400 ">
      <Navbar />
      <ServiceDashboardPage />
    </div>
  );
}
