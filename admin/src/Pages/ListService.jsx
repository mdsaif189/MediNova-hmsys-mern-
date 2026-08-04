import React from "react";
import Navbar from "../Component/Navbar";
import ListServicePage from "../Component/ListServicePage";

export default function ListService() {
  return (
    <div className="min-h-screen bg-radial-[at_top_right] from-fuchsia-300 via-fuchsia-50 to-purple-400 ">
      <Navbar />
      <ListServicePage />
    </div>
  );
}
