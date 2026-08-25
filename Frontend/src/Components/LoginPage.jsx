import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Key,
  Loader2,
  Stethoscope,
  ArrowLeft,
} from "lucide-react";
import MediNovaLogo from "../Components/MedinovaLogo";
import { toastStyles as ts } from "../assets/dummyStyles";
import { toast, Toaster } from "react-hot-toast";

const STORAGE_KEY = "doctorToken_v1";

export default function LoginPage() {
  const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((s) => ({
      ...s,
      [e.target.name]: e.target.value,
    }));

    // Clear errors instantly when the user starts typing again
    if (e.target.name === "email") setEmailError("");
    if (e.target.name === "password") setPasswordError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    // 1. Structural Inline Validations
    let hasError = false;
    if (!formData.email) {
      setEmailError("Email is required");
      hasError = true;
    }
    if (!formData.password) {
      setPasswordError("Password is required");
      hasError = true;
    }
    if (hasError) return;

    setIsLoading(true);

    try {
      // Keep this line if you still want the intentional 2.5s delay to show off your loader
      await new Promise((resolve) => setTimeout(resolve, 2500));

      const res = await fetch(`${API_BASE}/api/doctors/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok) throw new Error(json?.message || "Login failed");

      const token = json?.token || json?.data?.token;
      if (!token) throw new Error("Authentication token missing");

      const doctorId =
        json?.data?._id || json?.doctor?._id || json?.data?.doctor?._id;
      if (!doctorId) throw new Error("Doctor ID missing from server response");

      localStorage.setItem(STORAGE_KEY, token);
      window.dispatchEvent(
        new StorageEvent("storage", { key: STORAGE_KEY, newValue: token }),
      );

      toast.success("Login successful — redirecting...", {
        style: ts?.successToast,
      });
      setTimeout(() => navigate(`/doctor-admin/${doctorId}`), 700);
    } catch (err) {
      console.error("Login process failure:", err);
      toast.error(err.message || "Network error during login", {
        style: ts?.errorToast,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const slideInVariant = (direction) => ({
    hidden: {
      opacity: 0,
      x: direction === "left" ? -60 : direction === "right" ? 60 : 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  });

  return (
    // 🌟 Changed breakpoint to lg: items-center and justify-center to stay vertically stacked on mobile & tablet
    <div className="relative min-h-screen w-full flex flex-col lg:items-center lg:justify-center bg-radial-[at_top] from-violet-300 via-black/15 to-purple-500/80 overflow-y-auto font-sans p-4 py-6 lg:py-0">
      {/* 🌟 Repositioned Wrapper: 
          On mobile and tablets, it maintains a clean, tight, non-overlapping margin layout (mb-6).
          On desktop screens (lg:), it seamlessly locks to the top-left corner. */}
      <div className="w-full max-w-md mx-auto mb-6 lg:mb-0 lg:absolute lg:top-6 lg:left-6 z-50 flex justify-start">
        <Toaster position="top-right" reverseOrder={false} />
        <button
          type="button"
          onClick={() => navigate("/")} //
          className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-2.5 px-4 lg:py-3 lg:px-5 text-sm lg:text-md font-bold cursor-pointer hover:scale-105 duration-300 bg-linear-to-bl from-fuchsia-800 to-fuchsia-400"
        >
          <span className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150 transition-transform duration-800 ease-in-out z-0"></span>

          <span className="relative text-black rounded-full flex items-center gap-2 w-full justify-center group-hover:text-white z-10 transition-colors duration-500">
            <ArrowLeft size={18} />
            Go home
          </span>
        </button>
      </div>

      {/* 📦 Main Card */}
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.7, delayChildren: 0.3 }}
        whileHover={{
          scale: 1.03,
          y: -3,
          boxShadow: "0px 0px 30px 10px rgba(162, 28, 175, 0.6)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 6 }}
        // 🌟 Unified clean inner spacing for mobile & tablet (p-5 md:p-8)
        className=" animate__animated animate__zoomInUp  relative w-full max-w-md mx-auto p-5 md:p-8 rounded-2xl bg-black/10 border border-black/18 backdrop-blur-md shadow-2xl shadow-black/50 transition-shadow duration-300"
        style={{ animationDelay: "370ms" }}
      >
        <form onSubmit={handleLogin} className="flex flex-col gap-4 md:gap-6">
          {/* 1. Header */}
          <motion.div
            variants={slideInVariant("left")}
            className="text-center mb-1 md:mb-2 flex flex-col items-center justify-center"
          >
            {/* Logo Scaling */}
            <div className="mb-2 md:mb-3 flex justify-center items-center">
              <MediNovaLogo className="w-10 h-10 md:w-14 lg:w-16 lg:h-16 transition-transform duration-300 hover:scale-105" />
            </div>

            <div className="flex items-center justify-center gap-2 md:gap-3 w-full">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-br from-fuchsia-900 via-purple-600 to-rose-600 bg-clip-text text-transparent">
                Doctor Login
              </h2>

              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  color: ["#2563eb", "#06b6d4", "#a21caf", "#2563eb"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center justify-center"
              >
                <Stethoscope
                  className="w-6 h-6 md:w-8 md:h-8"
                  strokeWidth={2.5}
                />
              </motion.div>
            </div>

            <p className="text-xs md:text-sm text-zinc-700 mt-1">
              Enter your credentials to access your portal
            </p>
          </motion.div>

          {/* 2. Email Input */}
          <motion.div
            variants={slideInVariant("right")}
            className="flex flex-col gap-1"
          >
            <label className="text-[10px] md:text-xs font-semibold text-zinc-800 uppercase tracking-wider select-none mb-0.5">
              Email Address
            </label>
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.01, y: -1 }}
              transition={{ type: "spring", stiffness: 300, damping: 7 }}
            >
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-fuchsia-600 group-focus-within:text-fuchsia-500 transition-colors duration-300">
                <Mail size={16} className="animate-pulse" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                placeholder="doctor@medinova.com"
                className="bg-black/7 w-full pl-10 pr-4 py-2.5 md:py-3 border border-fuchsia-500/80 focus:border-fuchsia-500/50 rounded-xl text-zinc-800 placeholder-zinc-600 outline-none transition-all duration-200 focus:ring-4 focus:ring-fuchsia-500/10 text-xs md:text-sm disabled:opacity-50"
              />
            </motion.div>

            {emailError && (
              <p className="text-rose-600 text-[11px] md:text-xs font-medium mt-1 pl-1">
                {emailError}
              </p>
            )}
          </motion.div>

          {/* 3. Password Input */}
          <motion.div
            variants={slideInVariant("left")}
            className="flex flex-col gap-1"
          >
            <label className="text-[10px] md:text-xs font-semibold text-zinc-800 uppercase tracking-wider select-none mb-0.5">
              Password
            </label>
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.01, y: -1 }}
              transition={{ type: "spring", stiffness: 300, damping: 7 }}
            >
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-fuchsia-600 group-focus-within:text-fuchsia-500 transition-colors duration-300">
                <Lock size={16} className="animate-pulse" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 md:py-3 bg-black/7 border border-fuchsia-500/80 focus:border-fuchsia-500/50 rounded-xl text-zinc-800 placeholder-zinc-600 outline-none transition-all duration-200 focus:ring-4 focus:ring-fuchsia-500/10 text-xs md:text-sm disabled:opacity-50"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 cursor-pointer pr-3 flex items-center text-zinc-700 hover:text-zinc-950 transition-colors duration-300 disabled:opacity-50"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </motion.div>

            {passwordError && (
              <p className="text-rose-600 text-[11px] md:text-xs font-medium mt-1 pl-1">
                {passwordError}
              </p>
            )}
          </motion.div>

          {/* 4. Action Button */}
          <motion.div variants={slideInVariant("up")} className="mt-1">
            <motion.button
              type="submit"
              whileHover={isLoading ? {} : { scale: 1.01, y: -1 }}
              whileTap={isLoading ? {} : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 7 }}
              disabled={isLoading}
              className="btn !flex !items-center !justify-center !gap-2 w-full py-2.5 md:py-3 border-none text-white bg-fuchsia-800 outline-none rounded-xl cursor-pointer select-none text-sm md:text-base disabled:opacity-75 disabled:cursor-wait"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-purple-500" />
                  <span className="tracking-wide">Verifying Access...</span>
                </>
              ) : (
                <>
                  <Key className="w-4 h-4" />
                  <span>Login</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
