import React from "react";
import Navbar from "../Component/Navbar";
import ListPage from "../Component/ListPage";

export default function List() {
  return (
    <div className="min-h-screen  bg-linear-to-tr from-fuchsia-300 via-fuchsia-50 to-purple-400 no-scrollbar">
      <Navbar />
      <ListPage />
    </div>
  );
}
