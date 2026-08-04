import React from "react";
import DoctorNavbar from "./DoctorNavbar";
import ListPage from "../Components/ListPage";

export default function List() {
  return (
    <>
      <div className=" min-h-screen bg-radial-[at_bottom_left] from-purple-400 via-black/25 to-violet-500">
        <DoctorNavbar />
        <ListPage />
      </div>
    </>
  );
}
