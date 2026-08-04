import React from "react";
import DoctorNavbar from "./DoctorNavbar";
import EditDoctorProfile from "../Components/EditDoctorProfile";

export default function EditProfile() {
  return (
    <div className=" min-h-screen bg-radial-[at_top_left] from-purple-300 via-black/25 to-violet-500">
      <DoctorNavbar />
      <EditDoctorProfile />
    </div>
  );
}
