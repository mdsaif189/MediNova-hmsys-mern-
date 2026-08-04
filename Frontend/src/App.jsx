// import React, { useEffect, useState } from "react";
// import "animate.css";
// import { Route, Routes, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";
// import Home from "./Pages/Home";
// import PageTransition from "./Components/PageTransition";
// import Doctors from "./Pages/Doctors";
// import DoctorDetails from "./Pages/DoctorDetails";
// import Service from "./Pages/Service";
// import ServiceDetails from "./Pages/ServiceDetails";
// import Contact from "./Pages/Contact";
// import Login from "./Pages/Login";
// import DoctorHome from "./Pages/DoctorHome";
// import List from "./doctor/List";
// import EditProfile from "./doctor/EditProfile";
// import Appointments from "./Pages/Appointments";
// import { CircleChevronUpIcon } from "lucide-react";

// const ScroolToTop = () => {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo(0, 0);
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//   }, [pathname]);
//   return null;
// };

// // Scrool Button to send user to top

// const ScrollButton = () => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setVisible(window.scrollY > 200);
//     window.addEventListener("scroll", handleScroll, { passive: true });

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

//   return (
//     <button
//       onClick={scrollTop}
//       className={`fixed right-4 bottom-6 z-50 w-11 h-11 rounded-full flex items-center justify-center
//       bg-fuchsia-600 hover:bg-fuchsia-800 active:scale-80 cursor-pointer text-white shadow-lg transition-all duration-300
//       ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
//       hover:scale-110 hover:shadow-xl`}
//       title="Go to top"
//     >
//       <CircleChevronUpIcon size={22} />
//     </button>
//   );
// };

// export default function App() {
//   // To lock horizontal overflow
//   useEffect(() => {
//     document.body.style.overflowX = "hidden";
//     document.documentElement.style.overflowX = "hidden";
//     return () => {
//       document.body.style.overflowX = "auto";
//       document.documentElement.style.overflowX = "auto";
//     };
//   }, []);

//   // this location hook used for page transition animation here
//   const location = useLocation();

//   return (
//     <>
//       <ScroolToTop />
//       <div className="overflow-x-hidden bg-white text-black">
//         <AnimatePresence mode="wait">
//           <PageTransition key={location.pathname}>
//             <Routes location={location} key={location.pathname}>
//               {/* Home route */}
//               <Route path="/" element={<Home />} />

//               {/* doctors page  */}
//               <Route path="/doctors" element={<Doctors />} />

//               {/* doctor Details and Booking Appointments */}
//               <Route path="/doctors/:id" element={<DoctorDetails />} />

//               {/* service page */}
//               <Route path="/services" element={<Service />} />

//               {/* service Details and Bokking Appointments */}
//               <Route path="/services/:id" element={<ServiceDetails />} />

//               {/* Contact */}
//               <Route path="/contact" element={<Contact />} />

//               {/* Appointments */}

//               <Route path="/appointments" element={<Appointments />} />

//               {/* These are Doctor Routes */}

//               {/* Doctor login */}

//               <Route path="/doctor-admin-login" element={<Login />} />

//               {/* Doctor Dashboard */}
//               <Route path="/doctor-admin/:id" element={<DoctorHome />} />

//               {/* Doctor Dashboard Appointment list */}
//               <Route path="/doctor-admin/:id/appointments" element={<List />} />

//               {/* Doctor Dashboard edit profile */}
//               <Route
//                 path="/doctor-admin/:id/profile/edit"
//                 element={<EditProfile />}
//               />
//             </Routes>
//           </PageTransition>
//         </AnimatePresence>
//       </div>
//       <ScrollButton />
//     </>
//   );
// }

import React, { useEffect, useState } from "react";
import "animate.css";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { CircleChevronUpIcon } from "lucide-react";

// Component Imports
import Home from "./Pages/Home";
import PageTransition from "./Components/PageTransition";
import Doctors from "./Pages/Doctors";
import DoctorDetails from "./Pages/DoctorDetails";
import Service from "./Pages/Service";
import ServiceDetails from "./Pages/ServiceDetails";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import DoctorHome from "./Pages/DoctorHome";
import List from "./doctor/List";
import EditProfile from "./doctor/EditProfile";
import Appointments from "./Pages/Appointments";
import Pmedicine from "./Pages/Pmedicine";
import VerifyPaymentPage from "../VerifyPaymentPage";
import VerifyServicePaymentPage from "../VerifyServicePaymentPage";

// scroll fucntion

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Only scroll up if it's a completely new link click event, not a back/forward push
    if (!window.history.state || window.history.state.idx === 0) return;

    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

// Scroll Button to send user to top
const ScrollButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeoutId;
    const handleScroll = () => {
      // Throttling scroll checks prevents layout main-thread stuttering
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          setVisible(window.scrollY > 200);
          timeoutId = null;
        }, 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      className={`fixed right-4 bottom-6 z-50 w-11 h-11 rounded-full flex items-center justify-center 
      bg-fuchsia-600 hover:bg-fuchsia-800 active:scale-80 cursor-pointer text-white shadow-lg transition-all duration-300 
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"} 
      hover:scale-110 hover:shadow-xl`}
      title="Go to top"
    >
      <CircleChevronUpIcon size={22} />
    </button>
  );
};

export default function App() {
  // Lock horizontal overflow cleanly
  useEffect(() => {
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = "auto";
      document.documentElement.style.overflowX = "auto";
    };
  }, []);

  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      {/* MOUNTED TOASTER GLOBAL LAYOUT LAYER */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#18181b", color: "#fff", borderRadius: "8px" },
          duration: 4000,
        }}
      />
      <div className="overflow-x-hidden bg-white text-black min-h-screen">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Routes location={location} key={location.pathname}>
              {/* Public Client Side Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctors/:id" element={<DoctorDetails />} />
              <Route path="/services" element={<Service />} />
              <Route path="/services/:id" element={<ServiceDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/appointments" element={<Appointments />} />

              {/* Doctor Dashboard Management Architecture */}
              <Route path="/doctor-admin-login" element={<Login />} />
              <Route path="/doctor-admin/:id" element={<DoctorHome />} />
              <Route path="/doctor-admin/:id/appointments" element={<List />} />
              <Route
                path="/doctor-admin/:id/profile/edit"
                element={<EditProfile />}
              />
              <Route
                path="/doctor-admin/:id/add-medicine"
                element={<Pmedicine />}
              />

              {/* Verify payment page */}
              <Route
                path="/appointment/success"
                element={<VerifyPaymentPage />}
              />
              <Route
                path="/appointment/cancel"
                element={<VerifyPaymentPage />}
              />

              {/*  service Verify payment page */}
              <Route
                path="/service-appointment/success"
                element={<VerifyServicePaymentPage />}
              />
              <Route
                path="/service-appointment/cancel"
                element={<VerifyServicePaymentPage />}
              />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </div>
      <ScrollButton />
    </>
  );
}
