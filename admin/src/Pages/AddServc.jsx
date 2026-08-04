import React from "react";
import Navbar from "../Component/Navbar";
import AddService from "../Component/AddService";

export default function AddServc() {
  return (
    <div className="min-h-screen bg-radial-[at_bottom] from-fuchsia-400 via-fuchsia-50 to-purple-400 ">
      <Navbar />
      <AddService />
    </div>
  );
}
