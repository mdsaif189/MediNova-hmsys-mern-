import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { navbarStyles as ns } from "../assets/dummyStyles";
import { motion } from "framer-motion";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import MediNovaLogo from "../Component/MedinovaLogo";
import {
  Calendar,
  Calendar1,
  Grid,
  HomeIcon,
  List,
  Menu,
  PlusSquare,
  User,
  UserPlus,
  Users,
  X,
  Key,
  ClipboardPlus,
  PillIcon,
} from "lucide-react";
import { SignIn, useAuth, useClerk, useUser } from "@clerk/react";

const NavItems = [
  { to: "/h", label: "Dashboard", icon: <HomeIcon size={16} /> },
  { to: "/add", label: "Add Doctor", icon: <UserPlus size={16} /> },
  { to: "/list", label: "List Doctors", icon: <Users size={16} /> },
  { to: "/appointments", label: "Appointments", icon: <Calendar size={16} /> },
  {
    to: "/service-dashboard",
    label: "Service Dashboard",
    icon: <Grid size={16} />,
  },
  { to: "/add-service", label: "Add Service", icon: <PlusSquare size={16} /> },
  { to: "/list-service", label: "List Services", icon: <List size={16} /> },
  {
    to: "/service-appointments",
    label: "Service Appointments",
    icon: <Calendar size={16} />,
  },
  {
    to: "/add-medicine",
    label: "Add Medicine",
    icon: <ClipboardPlus size={16} />,
  },
  {
    to: "/medicine-list",
    label: "Medicine-list",
    icon: <PillIcon size={16} />,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navInnerRef = useRef(null);
  const indicatorRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Clerk
  const clerk = useClerk?.();
  const { getToken, isLoaded: authLoaded } = useAuth();
  const { isSignedIn, user, isLoaded: userLoaded } = useUser();

  // sliding active indicator

  const moveIndicator = useCallback(() => {
    const container = navInnerRef.current;
    const ind = indicatorRef.current;
    if (!container || !ind) return;

    const active = container.querySelector(".nav-item.active");
    if (!active) {
      ind.style.opacity = "0";
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const left = activeRect.left - containerRect.left + container.scrollLeft;
    const width = activeRect.width;

    ind.style.transform = `translateX(${left}px)`;
    ind.style.width = `${width}px`;
    ind.style.opacity = "1";
  }, []);

  useLayoutEffect(() => {
    moveIndicator();
    const t = setTimeout(() => {
      moveIndicator();
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname, moveIndicator]);

  useEffect(() => {
    const container = navInnerRef.current;
    if (!container) return;

    const onScroll = () => {
      moveIndicator();
    };
    container.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      moveIndicator();
    });
    ro.observe(container);
    if (container.parentElement) ro.observe(container.parentElement);

    window.addEventListener("resize", moveIndicator);

    moveIndicator();

    return () => {
      container.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", moveIndicator);
    };
  }, [moveIndicator]);

  // toggle for mobile menu

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    let mounted = true;
    const storeToken = async () => {
      if (!authLoaded || !userLoaded) return;
      if (!isSignedIn) {
        try {
          localStorage.removeItem("clerk_token");
        } catch (error) {
          // ignore if error
        }
        return;
      }
      try {
        if (getToken) {
          const token = await getToken();
          if (!mounted) return;
          if (token) {
            try {
              localStorage.setItem("clerk_token", token);
            } catch (e) {
              console.warn("Failed to write clerk token", e);
            }
          }
        }
      } catch (err) {
        console.warn("could not retrived", err);
      }
    };
    storeToken();
    return () => {
      mounted = false;
    };
  }, [isSignedIn, authLoaded, userLoaded, getToken]);

  // to open clerk signIn

  const handleOpenSignIn = () => {
    if (!clerk || !clerk.openSignIn) {
      console.warn("clerk is not available");
      return;
    }
    clerk.openSignIn();
    navigate("/h");
  };

  // To sign Out

  const handleSignOut = async () => {
    if (!clerk || !clerk.signOut) {
      console.warn("clerk is not available");
      return;
    }
    try {
      await clerk.signOut();
    } catch (err) {
      console.error("Signed Out failed");
    } finally {
      try {
        localStorage.removeItem("clerk_token");
      } catch (error) {
        // ignore
      }
      navigate("/");
    }
  };
  return (
    <>
      <header className={ns.header}>
        <nav className={ns.navContainer}>
          <div className={ns.flexContainer}>
            <div className={ns.logoContainer}>
              {/* <img src="/logo.png" alt="logo" className={ns.logoImage} /> */}
              <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
              <Link to="/">
                <div className={ns.logoLink}>MediNova</div>
                <div className={ns.logoSubtext}>HealthCare Solution</div>
              </Link>
            </div>

            {/* Center of navbar start here */}

            <div className="hidden lg:flex items-center justify-center relative">
              <div className="glow relative rounded-3xl">
                <div className="relative flex items-center w-full h-full">
                  <div
                    ref={navInnerRef}
                    className="nav center-inner relative whitespace-nowrap rounded-[23px] bg-white/20 backdrop-blur-sm lg:px-3 py-3 flex items-center gap-[6px] border-2 border-fuchsia-500 overflow-x-auto font-bold"
                    tabIndex={0}
                    style={{ WebkitOverflowScrolling: "touch" }}
                  >
                    {NavItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.to}
                        className="relative z-10 px-1 py-1 flex flex-col items-center justify-center text-center text-[1em] font-bold no-underline hover:text-white text-neutral-900 transition-colors duration-300 lg:text-xs xl:text-md rounded-lg text-sm"
                      >
                        {/* Icon displays directly on top of label now */}
                        <span className="block mb-1 font-bold">
                          {item.icon}
                        </span>
                        <span className="block">{item.label}</span>
                      </Link>
                    ))}
                    <span className="hover-pill"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Login Button start */}
            {/* Right Side */}
            <div className={ns.rightContainer}>
              {/* Auth */}
              {isSignedIn ? (
                <div className="hidden lg:flex items-center gap-5">
                  <motion.button
                    onClick={handleSignOut}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.8, y: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 7 }}
                    className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-2 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none"
                  >
                    <Key className="w-4 h-4 inline-flex" />
                    <span>Sign Out</span>
                  </motion.button>
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-2">
                  <motion.button
                    onClick={handleOpenSignIn}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.8, y: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 7,
                    }}
                    className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-2 border-none text-white bg-fuchsia-700 outline-none rounded-xl cursor-pointer select-none"
                  >
                    <Key className="w-4 h-4 inline-flex" />
                    <span>Login</span>
                  </motion.button>
                </div>
              )}

              {/* Mobile menu */}
              <button
                onClick={() => setOpen((v) => !v)}
                className={ns.mobileMenuButton}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {open && (
            <div
              className={ns.mobileOverlay}
              onClick={() => setOpen(false)}
            ></div>
          )}
          {open && (
            <div className={ns.mobileMenuContainer} id="mobile-menu">
              <div className={ns.mobileMenuInner}>
                <MobileItem
                  to="/h"
                  label="Dashboard"
                  icon={<HomeIcon size={16} />}
                  onClick={() => setOpen(false)}
                />

                <MobileItem
                  to="/add"
                  label="Add Doctor"
                  icon={<UserPlus size={16} />}
                  onClick={() => setOpen(false)}
                />
                <MobileItem
                  to="/list"
                  label="List Doctors"
                  icon={<Users size={16} />}
                  onClick={() => setOpen(false)}
                />
                <MobileItem
                  to="/appointments"
                  label="Appointments"
                  icon={<Calendar size={16} />}
                  onClick={() => setOpen(false)}
                />

                <MobileItem
                  to="/service-dashboard"
                  label="Service Dashboard"
                  icon={<Grid size={16} />}
                  onClick={() => setOpen(false)}
                />
                <MobileItem
                  to="/add-service"
                  label="Add Service"
                  icon={<PlusSquare size={16} />}
                  onClick={() => setOpen(false)}
                />
                <MobileItem
                  to="/list-service"
                  label="List Services"
                  icon={<List size={16} />}
                  onClick={() => setOpen(false)}
                />
                <MobileItem
                  to="/service-appointments"
                  label="Service Appointments"
                  icon={<Calendar size={16} />}
                  onClick={() => setOpen(false)}
                />

                <MobileItem
                  to="/add-medicine"
                  label="Add Medicine"
                  icon={<ClipboardPlus size={16} />}
                  onClick={() => setOpen(false)}
                />

                <MobileItem
                  to="/medicine-list"
                  label="Medicine-list"
                  icon={<PillIcon size={16} />}
                  onClick={() => setOpen(false)}
                />

                <div className={ns.mobileAuthContainer}>
                  {isSignedIn ? (
                    <button
                      onClick={() => {
                        handleSignOut();
                        setOpen(false);
                      }}
                      className={ns.mobileSignOutButton}
                    >
                      Sign Out
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          handleOpenSignIn();
                          setOpen(false);
                        }}
                        className={
                          ns.mobileLoginButton + " " + ns.cursorPointer
                        }
                      >
                        Login
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}

function MobileItem({ to, icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `${ns.mobileItemBase}
//   ${isActive ? ns.mobileItemActive : ns.mobileItemInactive}`}
    >
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </NavLink>
  );
}

// old code -/////////////////////////////////////////////////////////////////////

// return (
//     <>
//       <header className={ns.header}>
//         <nav className={ns.navContainer}>
//           <div className={ns.flexContainer}>
//             <div className={ns.logoContainer}>
//               {/* <img src="/logo.png" alt="logo" className={ns.logoImage} /> */}
//               <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
//               <Link to="/">
//                 <div className={ns.logoLink}>MediNova</div>
//                 <div className={ns.logoSubtext}>HealthCare Solution</div>
//               </Link>
//             </div>

//             {/* Center of navbar start here */}

//             <div className="hidden lg:flex items-center justify-center relative">
//               <div className="glow relative rounded-3xl">
//                 <div className="relative flex items-center w-full h-full">
//                   <div
//                     ref={navInnerRef}
//                     className="nav center-inner relative whitespace-nowrap rounded-[23px] bg-white/20 backdrop-blur-sm lg:px-3 py-3 flex items-center gap-4 border-2 border-fuchsia-500 overflow-x-auto font-bold"
//                     tabIndex={0}
//                     style={{ WebkitOverflowScrolling: "touch" }}
//                   >
//                     {NavItems.map((item, index) => (
//                       <Link
//                         key={index}
//                         to={item.to}
//                         className="relative z-10 px-1 py-1 flex flex-col items-center justify-center text-center text-[1em] font-bold no-underline hover:text-white text-neutral-900 transition-colors duration-300 lg:text-xs xl:text-md rounded-lg text-sm"
//                       >
//                         {/* Icon displays directly on top of label now */}
//                         <span className="block mb-1 font-bold">
//                           {item.icon}
//                         </span>
//                         <span className="block">{item.label}</span>
//                       </Link>
//                     ))}
//                     <span className="hover-pill"></span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Login Button start */}
//             {/* Right Side */}
//             <div className={ns.rightContainer}>
//               {/* Auth */}
//               {isSignedIn ? (
//                 <div className="hidden lg:flex items-center gap-5">
//                   <motion.button
//                     onClick={handleSignOut}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.8, y: 1 }}
//                     transition={{ type: "spring", stiffness: 300, damping: 7 }}
//                     className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-2 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none"
//                   >
//                     <Key className="w-4 h-4 inline-flex" />
//                     <span>Sign Out</span>
//                   </motion.button>
//                 </div>
//               ) : (
//                 <div className="hidden lg:flex items-center gap-2">
//                   <motion.button
//                     onClick={handleOpenSignIn}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.8, y: 1 }}
//                     transition={{
//                       type: "spring",
//                       stiffness: 300,
//                       damping: 7,
//                     }}
//                     className="btn hidden md:!inline-flex !items-center !gap-2 px-4 py-2 border-none text-white bg-fuchsia-700 outline-none rounded-xl cursor-pointer select-none"
//                   >
//                     <Key className="w-4 h-4 inline-flex" />
//                     <span>Login</span>
//                   </motion.button>
//                 </div>
//               )}

//               {/* Mobile menu */}
//               <button
//                 onClick={() => setOpen((v) => !v)}
//                 className={ns.mobileMenuButton}
//               >
//                 {open ? <X size={18} /> : <Menu size={18} />}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation Menu */}
//           {open && (
//             <div
//               className={ns.mobileOverlay}
//               onClick={() => setOpen(false)}
//             ></div>
//           )}
//           {open && (
//             <div className={ns.mobileMenuContainer} id="mobile-menu">
//               <div className={ns.mobileMenuInner}>
//                 <MobileItem
//                   to="/h"
//                   label="Dashboard"
//                   icon={<HomeIcon size={16} />}
//                   onClick={() => setOpen(false)}
//                 />

//                 <MobileItem
//                   to="/add"
//                   label="Add Doctor"
//                   icon={<UserPlus size={16} />}
//                   onClick={() => setOpen(false)}
//                 />
//                 <MobileItem
//                   to="/list"
//                   label="List Doctors"
//                   icon={<Users size={16} />}
//                   onClick={() => setOpen(false)}
//                 />
//                 <MobileItem
//                   to="/appointments"
//                   label="Appointments"
//                   icon={<Calendar size={16} />}
//                   onClick={() => setOpen(false)}
//                 />

//                 <MobileItem
//                   to="/service-dashboard"
//                   label="Service Dashboard"
//                   icon={<Grid size={16} />}
//                   onClick={() => setOpen(false)}
//                 />
//                 <MobileItem
//                   to="/add-service"
//                   label="Add Service"
//                   icon={<PlusSquare size={16} />}
//                   onClick={() => setOpen(false)}
//                 />
//                 <MobileItem
//                   to="/list-service"
//                   label="List Services"
//                   icon={<List size={16} />}
//                   onClick={() => setOpen(false)}
//                 />
//                 <MobileItem
//                   to="/service-appointments"
//                   label="Service Appointments"
//                   icon={<Calendar size={16} />}
//                   onClick={() => setOpen(false)}
//                 />

//                 <MobileItem
//                   to="/add-medicine"
//                   label="Add Medicine"
//                   icon={<ClipboardPlus size={16} />}
//                   onClick={() => setOpen(false)}
//                 />

//                 <MobileItem
//                   to="/medicine-list"
//                   label="Medicine-list"
//                   icon={<PillIcon size={16} />}
//                   onClick={() => setOpen(false)}
//                 />

//                 <div className={ns.mobileAuthContainer}>
//                   {isSignedIn ? (
//                     <button
//                       onClick={() => {
//                         handleSignOut();
//                         setOpen(false);
//                       }}
//                       className={ns.mobileSignOutButton}
//                     >
//                       Sign Out
//                     </button>
//                   ) : (
//                     <div className="space-y-2">
//                       <button
//                         onClick={() => {
//                           handleOpenSignIn();
//                           setOpen(false);
//                         }}
//                         className={
//                           ns.mobileLoginButton + " " + ns.cursorPointer
//                         }
//                       >
//                         Login
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}
//         </nav>
//       </header>
//     </>
//   );
// }

// function MobileItem({ to, icon, label, onClick }) {
//   return (
//     <NavLink
//       to={to}
//       onClick={onClick}
//       className={({ isActive }) => `${ns.mobileItemBase}
// //   ${isActive ? ns.mobileItemActive : ns.mobileItemInactive}`}
//     >
//       {icon}
//       <span className="font-medium text-sm">{label}</span>
//     </NavLink>
//   );
// }
