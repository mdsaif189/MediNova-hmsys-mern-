import React, { useMemo, useState } from "react";
import { navbarStylesDr as ns } from "../assets/dummyStyles";
import MediNovaLogo from "../Components/MediNovaLogo";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useParams, Link, NavLink } from "react-router-dom";
import {
  Calendar,
  EditIcon,
  HomeIcon,
  LogOut,
  LogOutIcon,
  Menu,
  Pill,
  X,
} from "lucide-react";

export default function DoctorNavbar() {
  const [open, setOpen] = useState(false);
  // 🌟 Track which link index is currently hovered
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const params = useParams();
  const location = useLocation();

  const doctorId = useMemo(() => {
    if (params?.id) return params.id;
    const m = location.pathname.match(/\/doctor-admin\/([^/]+)/);
    if (m) return m[1];
    return null;
  }, [params, location.pathname]);

  const basePath = doctorId
    ? `/doctor-admin/${doctorId}`
    : "/doctor-admin/login";

  const navItems = [
    { name: "Dashboard", to: `${basePath}`, Icon: HomeIcon },
    { name: "Appointments", to: `${basePath}/appointments`, Icon: Calendar },
    { name: "Edit Profile", to: `${basePath}/profile/edit`, Icon: EditIcon },
    { name: "Medicine", to: `${basePath}/add-medicine`, Icon: Pill },
  ];

  return (
    <>
      <nav className={ns.navContainer}>
        <div className={ns.leftBrand}>
          <div className={ns.logoContainer}>
            <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
          </div>

          {/* title */}
          <div className={ns.brandTextContainer}>
            <div className={ns.brandTitle}>MedNov</div>
            <div className={ns.brandSubtitle}>HealthCare Solution</div>
          </div>
        </div>

        {/* desktop navigation */}
        <div className="hidden lg:flex flex-1 justify-center">
          {/* 🌟 Added onMouseLeave to clear the active pill when the cursor leaves the nav area entirely */}
          <div
            className="relative flex items-center gap-5 px-4 py-2"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navItems.map((item, index) => {
              const IconComponent = item.Icon;

              return (
                <Link
                  key={index}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className="relative z-10 px-4 py-2 flex flex-col items-center justify-center text-center text-[1em] font-bold no-underline text-neutral-900 transition-colors duration-300 lg:text-xs xl:text-md rounded-lg text-sm group"
                >
                  {/* 🌟 Dynamic text color swap on hover */}
                  <span className="block mb-1 font-bold text-neutral-900 group-hover:text-white transition-colors duration-300">
                    {IconComponent && <IconComponent size={20} />}
                  </span>
                  <span className="block text-neutral-900 group-hover:text-white transition-colors duration-300">
                    {item.name}
                  </span>

                  {/* 🌟 Active Pill Component managed dynamically by Framer Motion */}
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.span
                        layoutId="navHoverPill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 z-[-1] rounded-4xl"
                        style={{
                          background:
                            "linear-gradient(45deg, rgb(68, 5, 68), rgb(198, 134, 198))",
                        }}
                      />
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </div>
        </div>

        {/* logout button */}
        <div className={ns.rightActions}>
          <div className="hidden lg:flex items-center gap-2">
            <motion.button
              onClick={() => {
                window.location.href = "/doctor-admin-login";
              }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.8, y: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 7 }}
              className="btn hidden md:!inline-flex !items-center !gap-1 px-2.5 py-2 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none"
            >
              <LogOutIcon size={16} />
              <span>LogOut</span>
            </motion.button>
          </div>
          {/* toggle in mobile */}

          <button
            onClick={() => setOpen((s) => !s)}
            className={ns.hamburgerButtonMd}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={() => setOpen((s) => !s)}
            className={ns.hamburgerButtonLg}
          >
            {open ? <X size={22} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile container */}

      <div className={ns.mobileMenuContainer(open)}>
        <div className={ns.mobileMenuContent}>
          {navItems.map(({ name, to, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === basePath}
              className={({ isActive }) => `${ns.mobileBaseLink} 
            ${isActive ? ns.mobileActiveLink : ns.mobileInactiveLink}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} className="text-fuchsia-800" />
              <span>{name}</span>
            </NavLink>
          ))}

          <button
            onClick={() => {
              setOpen(false);
              window.location.href = "/doctor-admin-login";
            }}
            className={ns.mobileLogoutButton}
          >
            <div className={ns.mobileLogoutContent}>
              <LogOut size={18} />
              Logout
            </div>
          </button>
        </div>
      </div>
      <div className={ns.spacer}></div>
    </>
  );
}
