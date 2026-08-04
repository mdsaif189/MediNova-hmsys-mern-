import React from "react";
import Navbar from "../Component/Navbar";
import AddPage from "../Component/AddPage";

export default function Add() {
  return (
    <>
      <div className="min-h-screen  bg-linear-to-br from-fuchsia-300 via-fuchsia-100 to-purple-500 overflow-y-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-none]">
        <Navbar />
        <AddPage />
      </div>
    </>
  );
}
