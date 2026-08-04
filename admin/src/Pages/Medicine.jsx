import React from "react";
import Navbar from "../Component/Navbar";
import AddMedicinePage from "../Component/AddMedicinePage";

export default function Medicine() {
  return (
    <div className="min-h-screen bg-radial-[at_bottom_right] from-fuchsia-400 via-black/20 to-purple-300 ">
      <Navbar />
      <AddMedicinePage/>
    </div>
  );
}
