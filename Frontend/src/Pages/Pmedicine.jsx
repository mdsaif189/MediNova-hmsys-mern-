import React from "react";
import DoctorNavbar from "../doctor/DoctorNavbar";

import PatientMedicine from "../doctor/PatientMedicine";

export default function DoctorHome() {
  return (
    <div className=" min-h-screen bg-radial-[at_top_right] from-purple-500/60 via-black/20 to-violet-400">
      <DoctorNavbar />
      <PatientMedicine/>
    </div>
  );
}
