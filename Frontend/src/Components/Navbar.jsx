import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { navbarStyles } from "../assets/dummyStyles";
import { Link, useLocation } from "react-router-dom";
import {
  SignOutButton,
  useClerk,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { Key, Menu, User, X } from "lucide-react";
import MediNovaLogo from "../Components/MedinovaLogo";

const STORAGE_KEY = "doctorToken_v1";

// NAV ITEMS
const navItems = [
  { label: "Home", href: "/" },
  { label: "Doctors", href: "/doctors" },
  { label: "Services", href: "/services" },
  { label: "Appointments", href: "/appointments" },
  { label: "Contact", href: "/contact" },
];

const MotionLink = motion(Link);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isDoctorLoggedIn, setIsDoctorLoggedIn] = useState(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const location = useLocation();
  const navRef = useRef(null);
  const clerk = useClerk();

  // isSignedIn is a boolean tracking your login state
  const { isSignedIn } = useUser();

  // Determine if anyone is logged in to change margins dynamically
  const isAnyoneLoggedIn = isSignedIn || isDoctorLoggedIn;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setIsDoctorLoggedIn(Boolean(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`${navbarStyles.navbarContainer} ${showNavbar ? navbarStyles.navbarVisible : navbarStyles.navbarHidden}`}
      >
        {/* 🌟 FIX: Moved the border inside the nav container so it stays sticky together */}
        <div className={navbarStyles.navbarBorder}></div>

        {/* 🌟 DYNAMIC CONTAINER MARGIN APPLIED HERE */}
        <div
          className={`${navbarStyles.contentWrapper} ${isAnyoneLoggedIn ? "md:mx-12" : "mx-auto"}`}
        >
          <div className={navbarStyles.flexContainer}>
            {/* LOGO */}
            <Link to="/" className={navbarStyles.logoLink}>
              <div className={navbarStyles.logoContainer}>
                <div className={navbarStyles.logoImageWrapper}>
                  <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
                </div>
              </div>
              <div className={navbarStyles.logoTextContainer}>
                <h1 className={navbarStyles.logotitle}>
                  <span className="inline-flex font-bold text-xl select-none">
                    {"MediNova".split("").map((char, index) => (
                      <motion.span
                        key={index}
                        className="inline-block bg-gradient-to-r from-purple-950 to-fuchsia-700 bg-clip-text text-transparent"
                        animate={{
                          y: [0, -6, 0],
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          repeatType: "loop",
                          ease: "easeInOut",
                          delay: index * 0.25,
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </h1>
                <p className={navbarStyles.logoSubtitle}>
                  <span>Healthcare</span> Solution
                </p>
              </div>
            </Link>

            {/* DESKTOP LINKS */}
            <div className="hidden lg:-mx-15 lg:flex items-center gap-2">
              <div className="nav relative text-black flex items-center gap-2 bg-transparent border-2 border-fuchsia-500 p-1.5 rounded-full shadow-lg select-none">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="relative z-10 px-4 py-2 inline-block text-[1em] font-bold no-underline hover:text-white text-neutral-800 hover:text-neutral-950 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
                <span></span>
              </div>
            </div>

            {/* RIGHT SIDE CONTAINER */}
            <div className={navbarStyles.rightContainer}>
              {!isSignedIn && (
                <div className="hidden md:flex items-center gap-4">
                  <Link
                    to="/doctor-admin-login"
                    className={navbarStyles.doctorAdminButton}
                  >
                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.8, y: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 7,
                      }}
                      className="btn !inline-flex !items-center !gap-2 px-3 py-2 border-none text-white bg-neutral-800 outline-none rounded-xl cursor-pointer select-none"
                    >
                      <User className={navbarStyles.doctorAdminIcon} />
                      <span className={navbarStyles.doctorAdminText}>
                        Doctor Admin
                      </span>
                    </motion.button>
                  </Link>

                  <motion.button
                    onClick={() => {
                      if (clerk) {
                        clerk.openSignIn();
                      } else {
                        console.error("Clerk is not initialized properly.");
                      }
                    }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.8, y: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 7 }}
                    className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-1 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none"
                  >
                    <Key className="w-4 h-4 inline-flex" />
                    <span>Login</span>
                  </motion.button>
                </div>
              )}

              {isSignedIn && (
                <div className="hidden sm:block">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox:
                          "!w-12 !h-12 rounded-full border-2 border-fuchsia-900 shadow-md transition-transform duration-200 hover:scale-105",
                      },
                    }}
                  />
                </div>
              )}

              {/* Mobile Toggle Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={navbarStyles.mobileToggle}
              >
                {isOpen ? (
                  <X className={navbarStyles.toggleIcon} />
                ) : (
                  <Menu className={navbarStyles.toggleIcon} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className={navbarStyles.mobileMenu}>
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.href;
                return (
                  <MotionLink
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.95, y: 1 }}
                    transition={{ type: "spring", stiffness: 600, damping: 5 }}
                    key={index}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`${navbarStyles.mobileMenuItem} ${isActive ? navbarStyles.mobileMenuItemActive : navbarStyles.mobileMenuItemInactive}`}
                  >
                    {item.label}
                  </MotionLink>
                );
              })}

              {isSignedIn && (
                <SignOutButton redirectUrl="/doctor-admin/login">
                  <div className="flex flex-col gap-2 w-full mt-4">
                    <Link
                      to="/doctor-admin/login"
                      className={navbarStyles.mobileDoctorAdminButton}
                      onClick={() => setIsOpen(false)}
                    >
                      Doctor Admin
                    </Link>
                    <div className={navbarStyles.mobileLoginContainer}>
                      <button className={navbarStyles.mobileLoginButton}>
                        Logout
                      </button>
                    </div>
                  </div>
                </SignOutButton>
              )}

              {!isSignedIn && (
                <div className="flex flex-col gap-2 w-full mt-4">
                  <Link
                    to="/doctor-admin-login"
                    className={navbarStyles.mobileDoctorAdminButton}
                    onClick={() => setIsOpen(false)}
                  >
                    Doctor Admin
                  </Link>
                  <div className={navbarStyles.mobileLoginContainer}>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        clerk.openSignIn();
                      }}
                      className={navbarStyles.mobileLoginButton}
                    >
                      Login
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <style className={navbarStyles.animationStyles}></style>
      </nav>
    </>
  );
}

// import React, { useRef, useState } from "react";
// import { motion, spring } from "motion/react";
// import { navbarStyles, navbarStylesDr } from "../assets/dummyStyles";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Show, SignOutButton, useClerk, UserButton } from "@clerk/react";
// import logo from "../assets/logo.png";
// import { Key, LogInIcon, Menu, User, X } from "lucide-react";
// import { div } from "motion/react-client";
// const STORAGE_KEY = "doctorToken_v1";

// //  NAV ITEMS

// const navItems = [
//   { label: "Home", href: "/" },
//   { label: "Doctors", href: "/doctors" },
//   { label: "Services", href: "/services" },
//   { label: "Appointments", href: "/appointments" },
//   { label: "Contact", href: "/contact" },
// ];

// const MotionLink = motion(Link);

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showNavbar, setShowNavbar] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const [isDoctorLoggedIn, setIsDoctorLoggedIn] = useState(() => {
//     try {
//       return Boolean(localStorage.getItem(STORAGE_KEY));
//     } catch {
//       return false;
//     }
//   });
//   const location = useLocation();
//   const navRef = useRef(null);
//   const clerk = useClerk();
//   const navigate = useNavigate();

//   return (
//     <>
//       <div className={navbarStyles.navbarBorder}></div>
//       <nav
//         className={`${navbarStyles.navbarContainer} ${showNavbar ? navbarStyles.navbarVisible : navbarStyles.navbarHidden}`}
//       >
//         <div className={navbarStyles.contentWrapper}>
//           <div className={navbarStyles.flexContainer}>
//             {/* LOGO */}

//             <Link to="/" className={navbarStyles.logoLink}>
//               <div className={navbarStyles.logoContainer}>
//                 <div className={navbarStyles.logoImageWrapper}>
//                   <img
//                     src={logo}
//                     alt="logo"
//                     className={navbarStyles.logoImage}
//                   />
//                 </div>
//               </div>
//               <div className={navbarStyles.logoTextContainer}>
//                 <h1 className={navbarStyles.logotitle}>
//                   <span className="text-xl bg-gradient-to-r from-purple-900 to-fuchsia-950 bg-clip-text text-transparent ">
//                     {" "}
//                     Medi
//                   </span>
//                   <span className="bg-gradient-to-r from-purple-900 to-fuchsia-800 bg-clip-text text-transparent">
//                     Nova
//                   </span>
//                 </h1>
//                 <p className={navbarStyles.logoSubtitle}>
//                   <span>Healthcare</span> Solution
//                 </p>
//               </div>
//             </Link>

//             {/* <div className={navbarStyles.desktopNav}> */}
//             <div className="hidden lg:-mx-15 lg:flex items-center gap-2">
//               {/* Added px-4 to give the inner pill safety padding gaps at the edges */}
//               <div className="nav relative text-black flex items-center gap-2 bg-fuchsia-100 border border-fuchsia-700 p-1.5 rounded-full shadow-lg select-none">
//                 {navItems.map((item) => (
//                   <Link
//                     key={item.href}
//                     to={item.href}
//                     className="relative z-10 px-4 py-2 inline-block text-[1em] font-bold no-underline hover:text-white text-neutral-800 hover:text-neutral-950 transition-colors duration-200"
//                   >
//                     {item.label}
//                   </Link>
//                 ))}

//                 {/* SINGLE SPA MASTER TRACKER - Rendered exactly once at the bottom */}
//                 <span></span>
//               </div>
//             </div>

//             {/* right side */}
//             <div className={navbarStyles.rightContainer}>
//               <div className=" hidden md:flex items-center gap-4">
//                 {/* BUTTON 1: Doctor Admin Login Link */}
//                 <Link
//                   to="/doctor-admin-login"
//                   className={navbarStyles.doctorAdminButton}
//                 >
//                   <motion.button
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.8, y: 1 }}
//                     transition={{ type: "spring", stiffness: 300, damping: 7 }}
//                     // role="button"
//                     className="btn !inline-flex !items-center !gap-2 px-3 py-2 border-none text-white bg-neutral-800 outline-none rounded-xl cursor-pointer select-none"
//                   >
//                     <User className={navbarStyles.doctorAdminIcon} />
//                     <span className={navbarStyles.doctorAdminText}>
//                       Doctor Admin
//                     </span>
//                   </motion.button>
//                 </Link>

//                 {/* BUTTON 2: Patient Login Action */}
//                 <motion.button
//                   onClick={() => {
//                     if (clerk) {
//                       clerk.openSignIn();
//                     } else {
//                       console.error("Clerk is not initialized properly.");
//                     }
//                   }}
//                   whileHover={{ scale: 1.02, y: -2 }}
//                   whileTap={{ scale: 0.8, y: 1 }}
//                   transition={{ type: "spring", stiffness: 300, damping: 7 }}
//                   // role="button"
//                   className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-1 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none"
//                 >
//                   {/* FIXED: Replaced the crashing LogInIcon variable with a pure Tailwind string */}
//                   <Key className="w-4 h-4 inline-flex" />
//                   <span>Login</span>
//                 </motion.button>
//               </div>

//               {/* signin toggle */}

//               <Show when="signed-in">
//                 <UserButton
//                   appearance={{
//                     elements: {
//                       avatarBox:
//                         "w-15 h-15 rounded-full border border-neutral-200 shadow-sm",
//                     },
//                   }}
//                 />
//               </Show>

//               {/* Toggle for mobile */}
//               <button
//                 onClick={() => setIsOpen(!isOpen)}
//                 className={navbarStyles.mobileToggle}
//               >
//                 {isOpen ? (
//                   <X className={navbarStyles.toggleIcon} />
//                 ) : (
//                   <Menu className={navbarStyles.toggleIcon} />
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation */}

//           {isOpen && (
//             <div className={navbarStyles.mobileMenu}>
//               {navItems.map((item, index) => {
//                 const isActive = location.pathname === item.href;
//                 return (
//                   <MotionLink
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.95, y: 1 }}
//                     transition={{ type: "spring", stiffness: 700, damping: 5 }}
//                     key={index}
//                     to={item.href}
//                     onClick={() => setIsOpen(false)}
//                     className={`${navbarStyles.mobileMenuItem}
//                        ${isActive ? navbarStyles.mobileMenuItemActive : navbarStyles.mobileMenuItemInactive}`}
//                   >
//                     {item.label}
//                   </MotionLink>
//                 );
//               })}

//               <SignOutButton redirectUrl="/doctor-admin/login">
//   {/* SINGLE PARENT WRAPPER OBJECT */}
//   <div className="flex flex-col gap-2">

//     <Link
//       to="/doctor-admin/login"
//       className={navbarStyles.mobileDoctorAdminButton}
//       onClick={() => setIsOpen(false)}
//     >
//       Doctor Admin
//     </Link>

//     <div className={navbarStyles.mobileLoginContainer}>
//       <button
//         onClick={() => clerk.openSignIn()}
//         className={navbarStyles.mobileLoginButton}
//       >
//         Login
//       </button>
//     </div>

//   </div>
// </SignOutButton>
//             </div>
//           )}
//         </div>
//         <style className={navbarStyles.animationStyles}></style>
//       </nav>
//     </>
//   );
// }
