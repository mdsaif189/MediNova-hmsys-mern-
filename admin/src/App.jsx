import React from "react";
import "animate.css";

import { Link, Route, Routes, useLocation } from "react-router-dom";
import Hero from "./Pages/Hero";
import { useUser } from "@clerk/react";
import Home from "./Pages/Home";
import Add from "./Pages/Add";
import List from "./Pages/List";
import Appointments from "./Pages/Appointments";
import ServiceDashboard from "./Pages/ServiceDashboard";
import AddServc from "./Pages/AddServc";
import ListService from "./Pages/ListService";
import ServiceAppointments from "./Pages/ServiceAppointments";
import { AnimatePresence } from "framer-motion";

// Import your custom PageTransition component (adjust path if needed)
import PageTransition from "./Component/PageTransition";
import AddMedicinePage from "./Component/AddMedicinePage";
import Medicine from "./Pages/Medicine";
import MedicineList from "./Pages/MedicineList";
import UpdateMedPage from "./Pages/UpdateMedPage";

function RequireAuth({ children }) {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) return null;
  if (!isSignedIn)
    return (
      <div
        className="min-h-screen font-mono flex items-center justify-center 
        bg-gradient-to-br from-fuchsia-400 via-fuchsia-100 to-fuchsia-900 px-4"
      >
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-extrabold leading-relaxed tracking-wide m-0 p-0">
            {"Please sign in to view this page!"
              .split("")
              .map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent m-0 p-0 animate-text-sequence"
                  style={{
                    "--in": `${i * 0.08}s`,
                    "--out": `${(arr.length - 1 - i) * 0.08}s`,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
          </p>

          <div className="flex justify-center">
            <Link to="/">
              <button
                className=" focus:active:scale-75 relative group  overflow-hidden border-1  w-32 h-12 rounded-4xl text-md font-bold cursor-pointer  hover:scale-105 transition-transform ease-in-out
       duration-300 bg-fuchsia-300 mt-5 hover:-translate-y-2"
              >
                <span className="absolute inset-0 flex items-center justify-center group-hover:-translate-y-full transition-transform duration-300 ">
                  Home
                </span>

                <span
                  className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-[-2] bg-linear-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200
          text-white rounded-t-sm transition-transform duration-500  "
                >
                  Let's go!
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  return children;
}

export default function App() {
  const location = useLocation(); // Fixed syntax casing here

  return (
    <>
      {/* Wrap everything in AnimatePresence and your PageTransition component once */}
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Hero />} />

            <Route
              path="/h"
              element={
                <RequireAuth>
                  <Home />
                </RequireAuth>
              }
            />

            <Route
              path="/add"
              element={
                <RequireAuth>
                  <Add />
                </RequireAuth>
              }
            />

            <Route
              path="/list"
              element={
                <RequireAuth>
                  <List />
                </RequireAuth>
              }
            />

            <Route
              path="/appointments"
              element={
                <RequireAuth>
                  <Appointments />
                </RequireAuth>
              }
            />

            <Route
              path="/service-dashboard"
              element={
                <RequireAuth>
                  <ServiceDashboard />
                </RequireAuth>
              }
            />

            <Route
              path="/add-service"
              element={
                <RequireAuth>
                  <AddServc />
                </RequireAuth>
              }
            />

            <Route
              path="/list-service"
              element={
                <RequireAuth>
                  <ListService />
                </RequireAuth>
              }
            />

            <Route
              path="/service-appointments"
              element={
                <RequireAuth>
                  <ServiceAppointments />
                </RequireAuth>
              }
            />

            {/* add medicine */}

            <Route
              path="/add-medicine"
              element={
                <RequireAuth>
                  <Medicine />
                </RequireAuth>
              }
            />

            <Route
              path="/medicine-list"
              element={
                <RequireAuth>
                  <MedicineList />
                </RequireAuth>
              }
            />

            <Route
              path="/update-medicine/:id"
              element={
                <RequireAuth>
                  <UpdateMedPage />
                </RequireAuth>
              }
            />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </>
  );
}

// import React from "react";
// import "animate.css";
// import { motion } from "framer-motion";
// import { Link, Route, Routes, useLocation } from "react-router-dom";
// import Hero from "./Pages/Hero";
// import { useUser } from "@clerk/react";
// import Home from "./Pages/Home";
// import Add from "./Pages/Add";
// import List from "./Pages/List";
// import Appointments from "./Pages/Appointments";
// import ServiceDashboard from "./Pages/ServiceDashboard";
// import AddServc from "./Pages/AddServc";
// import ListService from "./Pages/ListService";
// import ServiceAppointments from "./Pages/ServiceAppointments";

// function RequireAuth({ children }) {
//   const { isLoaded, isSignedIn } = useUser();

//   if (!isLoaded) return null;
//   if (!isSignedIn)
//     return (
//       <div
//         className="min-h-screen font-mono flex items-center justify-center
//         bg-gradient-to-br from-fuchsia-400 via-fuchsia-100 to-fuchsia-900 px-4"
//       >
//         <div className="text-center">
//           <p className="text-2xl md:text-3xl font-extrabold leading-relaxed tracking-wide m-0 p-0">
//             {"Please sign in to view this page!"
//               .split("")
//               .map((char, i, arr) => (
//                 <span
//                   key={i}
//                   className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent m-0 p-0 animate-text-sequence"
//                   style={{
//                     "--in": `${i * 0.08}s`,
//                     "--out": `${(arr.length - 1 - i) * 0.08}s`,
//                   }}
//                 >
//                   {char === " " ? "\u00A0" : char}
//                 </span>
//               ))}
//           </p>

//           <div className="flex justify-center">
//             <Link to="/">
//               <button
//                 className=" focus:active:scale-75 relative group  overflow-hidden border-1  w-32 h-12 rounded-4xl text-md font-bold cursor-pointer  hover:scale-105 transition-transform ease-in-out
//        duration-300 bg-fuchsia-300 mt-5 hover:-translate-y-2"
//               >
//                 <span className="absolute inset-0 flex items-center justify-center group-hover:-translate-y-full transition-transform duration-300 ">
//                   Home
//                 </span>

//                 <span
//                   className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-[-2] bg-linear-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200
//           text-white rounded-t-sm transition-transform duration-500  "
//                 >
//                   Lets go!
//                 </span>
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   return children;
// }

// export default function App() {
//   const Location=useLocation()
//   return (
//     <>

//       <Routes location={location} key={location.pathname}>
//         <Route path="/" element={<Hero />} />

//         <Route
//           path="/h"
//           element={
//             <RequireAuth>
//               <Home />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/add"
//           element={
//             <RequireAuth>
//               <Add />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/list"
//           element={
//             <RequireAuth>
//               <List />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/appointments"
//           element={
//             <RequireAuth>
//               <Appointments />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/service-dashboard"
//           element={
//             <RequireAuth>
//               <ServiceDashboard />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/add-service"
//           element={
//             <RequireAuth>
//               <AddServc />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/list-service"
//           element={
//             <RequireAuth>
//               <ListService />
//             </RequireAuth>
//           }
//         />

//         <Route
//           path="/service-appointments"
//           element={
//             <RequireAuth>
//               <ServiceAppointments />
//             </RequireAuth>
//           }
//         />
//       </Routes>
//     </>
//   );
// }
