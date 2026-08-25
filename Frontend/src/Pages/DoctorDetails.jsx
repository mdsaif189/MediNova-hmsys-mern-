import React, { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  CalendarCheck,
  MapPin,
  BadgeInfo,
  GraduationCap,
  Award,
  Clock,
  Star,
  Heart,
  Zap,
  Shield,
  Users,
  Phone,
  Loader,
  HeartPulseIcon,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Clerk client hooks
import { useAuth, useUser } from "@clerk/clerk-react";
import { doctorDetailStyles as ds } from "../assets/dummyStyles";

const MotionHeartPulse = motion(HeartPulseIcon);

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

function getScheduleDates(schedule) {
  if (!schedule) return [];

  const keys =
    typeof schedule === "object" && !Array.isArray(schedule)
      ? Object.keys(schedule)
      : [];

  // Parse keys into Date objects (supporting YYYY-MM-DD and ISO)
  const parsed = keys
    .map((k) => {
      const d = new Date(k);
      if (!isNaN(d)) return { key: k, date: d };

      // fallback: try splitting YYYY-MM-DD
      const parts = k.split("-").map((n) => Number(n));
      if (parts.length >= 3) {
        const [y, m, day] = parts;
        const dd = new Date(y, m - 1, day);
        if (!isNaN(dd)) return { key: k, date: dd };
      }
      return null;
    })
    .filter(Boolean);

  // Normalize compare by date-only (use UTC to avoid timezone time-of-day issues)
  const dateOnlyValue = (d) =>
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

  const today = new Date();
  const todayVal = dateOnlyValue(today);

  const past = parsed
    .filter((p) => dateOnlyValue(p.date) < todayVal)
    .sort(
      (a, b) =>
        // most recent past first (descending)
        dateOnlyValue(b.date) - dateOnlyValue(a.date),
    );

  const future = parsed
    .filter((p) => dateOnlyValue(p.date) >= todayVal)
    .sort(
      (a, b) =>
        // earliest first (ascending)
        dateOnlyValue(a.date) - dateOnlyValue(b.date),
    );

  // Return array of Date objects in desired order
  return [...past, ...future].map((p) => p.date);
}

/**
 * Normalize phone string: remove non-digits and return up to last 10 digits.
 * Returns empty string if no digits.
 */
function normalizePhoneTo10(phone) {
  if (!phone) return "";
  const digits = ("" + phone).replace(/\D/g, "");
  if (!digits) return "";
  // prefer last 10 digits (common when country code present)
  return digits.length <= 10 ? digits : digits.slice(-10);
}

export default function DoctorDetails() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    mobile: "",
    gender: "",
    email: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Clerk hooks
  const { getToken, isLoaded: authLoaded } = useAuth();
  const { isSignedIn, user, isLoaded: userLoaded } = useUser();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Prefill the form fields quietly if user is available (no UI markup change)
  useEffect(() => {
    if (!userLoaded) return;
    if (user) {
      const fullName =
        user.fullName ||
        `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
        "";
      const rawPhone =
        user.primaryPhone ||
        (user.phoneNumbers && user.phoneNumbers.length > 0
          ? user.phoneNumbers[0]
          : "") ||
        "";
      const phone = normalizePhoneTo10(rawPhone);
      const email =
        (user.emailAddresses && user.emailAddresses[0]?.emailAddress) ||
        user.primaryEmailAddress ||
        "";

      setFormData((prev) => ({
        ...prev,
        name: prev.name || fullName,
        mobile: prev.mobile || phone,
        email: prev.email || email,
      }));
    }
  }, [userLoaded, user]);

  useEffect(() => {
    let mounted = true;
    async function fetchDoctor() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/api/doctors/${id}`);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(
            body.message || `Failed to fetch (status ${res.status})`,
          );
        }
        const payload = await res.json();
        const doc = payload?.data || null;
        if (mounted) setDoctor(doc);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to fetch doctor");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchDoctor();
    return () => {
      mounted = false;
    };
  }, [id]);

  const next7 = useMemo(() => getScheduleDates(doctor?.schedule), [doctor]);
  const fee = Number(doctor?.fee ?? doctor?.fees ?? 0);

  const slots = useMemo(() => {
    if (!selectedDate || !doctor?.schedule) return [];
    const key = selectedDate.toISOString().split("T")[0];
    return doctor.schedule && doctor.schedule[key] ? doctor.schedule[key] : [];
  }, [selectedDate, doctor]);

  // Mobile input handlers: only digits, max 10
  const handleMobileChange = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: digits }));
  };

  const handleMobilePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData).getData("text");
    const digits = pasted.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: digits }));
  };

  const handleBooking = async () => {
    if (isSubmitting) return;

    // Validate patient details
    if (
      !formData.name ||
      !formData.age ||
      !formData.mobile ||
      !formData.gender ||
      !formData.email
    ) {
      toast.error("Please fill all patient details including email!", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }

    // Mobile must be exactly 10 digits
    const mobileDigits = (formData.mobile || "").replace(/\D/g, "");
    if (mobileDigits.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits.", {
        position: "top-center",
        autoClose: 2500,
      });
      return;
    }

    if (!selectedDate || !selectedSlot) {
      toast.error("Please select a date and time slot", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }

    if (!authLoaded || !userLoaded) {
      toast.error("Authentication not ready. Please try again in a moment.", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }

    if (!isSignedIn) {
      toast.error("You must sign in to create an appointment.", {
        position: "top-center",
        autoClose: 2200,
      });
      return;
    }

    setIsSubmitting(true);

    const dateISO = selectedDate.toISOString().split("T")[0]; // YYYY-MM-DD

    // prefer fields from doctor object (this is only sent as a hint; backend will use DB)
    const doctorNameValue = doctor?.name || "";
    const specialityValue =
      doctor?.specialization ||
      doctor?.speciality ||
      doctor?.specialityName ||
      "";

    // optional owner from doctor object (backend will prefer doctor.owner)
    const ownerValue = doctor?.owner || undefined;

    const payload = {
      doctorId: doctor._id || doctor.id,
      doctorName: doctorNameValue,
      speciality: specialityValue,
      owner: ownerValue,
      // NEW: send image hints (optional — backend prefers DB but accepts these)
      doctorImageUrl: doctor?.imageUrl || doctor?.image || "",
      doctorImagePublicId:
        doctor?.imagePublicId || doctor?.image?.publicId || "",
      patientName: formData.name,
      mobile: mobileDigits,
      age: formData.age,
      gender: formData.gender,
      date: dateISO,
      time: selectedSlot,
      fee: fee,
      fees: fee,
      paymentMethod: paymentMethod || "Online",
      email: formData.email,
    };

    try {
      const token = await getToken();
      if (!token) {
        throw new Error("Failed to obtain authentication token.");
      }

      const res = await fetch(`${API_BASE}/api/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => null);
      if (!res.ok) {
        const message =
          body?.message || body?.error || `Booking failed (${res.status})`;
        toast.error(message, { position: "top-center" });
        setIsSubmitting(false);
        return;
      }

      // If checkoutUrl is returned -> redirect to Stripe Checkout
      if (body.checkoutUrl) {
        // redirect user to Stripe Checkout
        window.location.href = body.checkoutUrl;
        return;
      }

      // Booking created (Cash or free)
      toast.success("Booking successful", {
        position: "top-center",
        autoClose: 1500,
      });

      // navigate to appointments list (you can change this path)
      setTimeout(() => {
        window.location.href = "/appointments?payment_status=Pending";
      }, 700);
    } catch (err) {
      console.error("Booking error:", err);
      toast.error(
        err?.message || "Network error - booking failed (auth or server issue)",
        { position: "top-center" },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // UI start here

  if (loading)
    return (
      <div className={ds.loadingContainer}>
        <div>
          <span>
            <Loader size={20} className="animate-spin" />
          </span>
          Loading doctor...
        </div>
      </div>
    );

  if (error)
    return (
      <div className={ds.errorContainer}>
        <div className={ds.errorContent}>
          <div className={ds.errorText}>Error</div>
          <div className={ds.errorMessage}>{error}</div>
          <Link to="/doctors">
            <button
              type="button"
              className="focus:active:scale-75 mt-5 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-10  text-md font-bold cursor-pointer  hover:scale-105 
                                                   duration-300 bg-linear-to-tl from-fuchsia-600 to-fuchsia-400"
            >
              <span
                className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                                                     transition-transform duration-800 ease-in-out z-0 "
              ></span>

              <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                <ArrowLeft size={20} />
                Back to Doctors
              </span>
            </button>
          </Link>
        </div>
      </div>
    );

  if (!doctor)
    return (
      <div className={ds.notFoundContainer}>
        <div className={ds.notFoundContent}>
          <div className={ds.notFoundEmoji}>😷</div>
          <h1 className={ds.notFoundTitle}>Doctor Not Found</h1>
          <Link to="/doctors">
            <button
              type="button"
              className="focus:active:scale-75 mt-5 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-10  text-md font-bold cursor-pointer  hover:scale-105 
                                                   duration-300 bg-linear-to-tl from-fuchsia-600 to-fuchsia-400"
            >
              <span
                className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                                                     transition-transform duration-800 ease-in-out z-0 "
              ></span>

              <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                <ArrowLeft size={20} />
                Back to Doctors
              </span>
            </button>
          </Link>
        </div>
      </div>
    );

  return (
    <div
      className={`${ds.pageContainer} bg-radial-[at_top_right] from-violet-400 via-violet-100 to-purple-400`}
    >
      <ToastContainer />
      {/* Header */}
      <div className={ds.headerContainer}>
        <div className={ds.headerContent}>
          <div className={ds.headerFlex}>
            <Link to="/doctors">
              <button
                type="button"
                className="focus:active:scale-75  relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-2 px-5  text-md font-bold cursor-pointer  hover:scale-105 
                                                   duration-300 bg-linear-to-bl from-fuchsia-800 to-fuchsia-400"
              >
                <span
                  className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                                                     transition-transform duration-800 ease-in-out z-0 "
                ></span>

                <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                  <ArrowLeft size={20} />
                  Back
                </span>
              </button>
            </Link>

            {/* header title */}

            <div className="flex items-center gap-3">
              <h1
                className={`${ds.headerTitle} flex items-center justify-center gap-3`}
              >
                <div>
                  {"Doctor Profile".split("").map((char, i, arr) => (
                    <span
                      key={i}
                      className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-br from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
                      style={{
                        "--in": `${i * 0.08}s`,
                        "--out": `${(arr.length - 1 - i) * 0.08}s`,
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </div>
                <span className="flex items-center mt-2">
                  <MotionHeartPulse
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    animate={{
                      // 1. Scale effect (The Pulse)
                      scale: [1, 1.2, 1],
                      // 2. Color effect (Matches your text gradient flavors)
                      color: ["#9333ea", "#e11d48", "#701a75", "#9333ea"],
                    }}
                    transition={{
                      duration: 2, // Time for one full loop
                      repeat: Infinity, // Loop forever
                      ease: "easeInOut", // Smooth easing function
                    }}
                  />
                </span>
              </h1>
            </div>

            <div className={ds.headerRatingContainer}>
              <Star className={ds.headerRatingIcon} size={18} />
              <span className={ds.headerRatingText}>{doctor.rating}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${ds.mainContent} ${
          isVisible ? ds.visibleState : ds.hiddenState
        }`}
      >
        {/* profile card */}
        <motion.div
          whileHover={{ scale: 1.01, y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 5 }}
          className={ds.profileCard}
        >
          <div className={ds.profileGrid}>
            <div className={ds.leftColumn}>
              <div className={ds.avatarContainer}>
                <div className={ds.avatarGlow}></div>

                <img
                  src={
                    doctor.imageUrl || doctor.image || "/placeholder-doctor.jpg"
                  }
                  alt={doctor.name}
                  className={ds.avatarImage}
                  style={{ objectPosition: "center" }}
                />
              </div>

              <div className={ds.statsGrid}>
                <div className={ds.statBox}>
                  <Heart className={`${ds.statIcon} ${ds.heartIcon}`} />
                  <div className={ds.statValue}>{doctor.success}%</div>
                  <div className={ds.statLabel}>Success</div>
                </div>
                <div className={ds.statBox}>
                  <Award className={`${ds.statIcon} ${ds.awardIcon}`} />
                  <div className={ds.statValue}>{doctor.experience} Years</div>
                  <div className={ds.statLabel}>Experience</div>
                </div>
                <div className={ds.statBox}>
                  <Users className={`${ds.statIcon} ${ds.usersIcon}`} />
                  <div className={ds.statValue}>{doctor.patients}</div>
                  <div className={ds.statLabel}>Patients</div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className={ds.rightColumn}>
              <div className="space-y-3">
                <h1 className={ds.doctorName}>{doctor.name}</h1>
                <div className={ds.specializationBadge}>
                  <Zap className={ds.badgeIcon} />
                  {doctor.specialization ||
                    doctor.speciality ||
                    doctor.specialization}
                </div>
              </div>

              <div className={ds.infoGrid}>
                <div className={ds.infoItem}>
                  <GraduationCap className={ds.infoIcon} />
                  <div>
                    <div className={ds.infoLabel}>Qualifications</div>
                    <div className={ds.infoValue}>{doctor.qualifications}</div>
                  </div>
                </div>

                <div className={ds.infoItem}>
                  <MapPin className={ds.infoIcon} />
                  <div>
                    <div className={ds.infoLabel}>Location</div>
                    <div className={ds.infoValue}>{doctor.location}</div>
                  </div>
                </div>

                <div className={ds.infoItem}>
                  <Clock className={ds.infoIcon} />
                  <div>
                    <div className={ds.infoLabel}>Consultation Fee</div>
                    <div className={ds.feeValue}>₹{fee}</div>
                  </div>
                </div>

                <div className={ds.infoItem}>
                  <Shield className={ds.infoIcon} />
                  <div>
                    <div className={ds.infoLabel}>Availability</div>
                    <div className={ds.infoValue}>
                      {doctor.availability === "Available" || doctor.available
                        ? "Available"
                        : "Available Soon"}
                    </div>
                  </div>
                </div>
              </div>

              <div className={ds.aboutContainer}>
                <div className={ds.aboutHeader}>
                  <BadgeInfo className={ds.aboutIcon} />
                  <h3 className={ds.aboutTitle}>About Doctor</h3>
                </div>
                <p className={ds.aboutText}>{doctor.about || doctor.bio}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* APPOINTMENT */}
        <motion.div
          whileHover={{ scale: 1.01, y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 5 }}
          className={ds.appointmentContainer}
        >
          <div className={ds.appointmentContent}>
            <div className={ds.appointmentHeader}>
              <CalendarCheck className={ds.appointmentIcon} />
              <h2 className={ds.appointmentTitle}>Book Your Appointment</h2>
            </div>

            <div className={ds.appointmentGrid}>
              {/* LEFT COLUMN */}
              <div className={ds.dateSection}>
                <h3 className={ds.dateTitle}>
                  <CalendarCheck className={ds.dateTitleIcon} /> Select Date
                </h3>

                <div className={ds.dateScrollContainer}>
                  <div className={ds.dateButtonsContainer}>
                    {next7.map((date) => {
                      const isSelected =
                        selectedDate?.toDateString() === date.toDateString();
                      return (
                        <button
                          key={date.toISOString()}
                          onClick={() => setSelectedDate(date)}
                          className={`${ds.dateButton} ${
                            isSelected
                              ? ds.dateButtonSelected
                              : ds.dateButtonUnselected
                          }`}
                        >
                          <div className={ds.dateContent}>
                            <div className={ds.dateWeekday}>
                              {date.toLocaleDateString("en-US", {
                                weekday: "short",
                              })}
                            </div>
                            <div className={ds.dateDay}>{date.getDate()}</div>
                            <div className={ds.dateMonth}>
                              {date.toLocaleDateString("en-US", {
                                month: "short",
                              })}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PATIENT FORM */}
                <div className={ds.patientForm}>
                  <h3 className={ds.patientFormTitle}>Patient Details</h3>

                  <div className={ds.patientFormGrid}>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className={ds.formInput}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />

                    <input
                      type="number"
                      placeholder="Age"
                      className={ds.formInput}
                      value={formData.age}
                      onChange={(e) =>
                        setFormData({ ...formData, age: e.target.value })
                      }
                    />

                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="\d{10}"
                      maxLength={10}
                      placeholder="Mobile Number (10 digits)"
                      className={ds.formInput}
                      value={formData.mobile}
                      onChange={(e) => handleMobileChange(e.target.value)}
                      onPaste={handleMobilePaste}
                    />

                    <select
                      className={ds.formSelect}
                      value={formData.gender}
                      onChange={(e) =>
                        setFormData({ ...formData, gender: e.target.value })
                      }
                    >
                      <option value="">Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>

                    <input
                      type="email"
                      placeholder="Email (optional - for receipts)"
                      className={ds.emailInput}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                    <div className="flex whitespace-nowrap">
                      <span className="text-zinc-500">
                        *Enter your email to receive appointment details.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className={ds.timeSlotsSection}>
                <h3 className={ds.timeSlotsTitle}>
                  <Clock className={ds.timeSlotsIcon} /> Available Time Slots
                </h3>

                <div className={ds.timeSlotsContainer}>
                  {slots.length === 0 && (
                    <p className={ds.noSlotsMessage}>
                      No time slots for this date.
                    </p>
                  )}

                  {slots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`${ds.timeSlotButton} ${
                        selectedSlot === slot
                          ? ds.timeSlotButtonSelected
                          : ds.timeSlotButtonUnselected
                      }`}
                    >
                      <div className={ds.timeSlotContent}>
                        <Clock className={ds.timeSlotIcon} />
                        <span>{slot}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* SUMMARY */}
                <div className={ds.summaryContainer}>
                  <div className={ds.summaryItem}>
                    <div className={ds.summaryRow}>
                      <span className={ds.summaryLabel}>Selected Doctor:</span>
                      <span className={ds.summaryValue}>
                        {doctor?.name || "—"}
                      </span>
                    </div>

                    <div className={ds.summaryRow}>
                      <span className={ds.summaryLabel}>
                        Doctor Speciality:
                      </span>
                      <span className={ds.summaryValue}>
                        {doctor?.specialization || doctor?.speciality || "—"}
                      </span>
                    </div>

                    <div className={ds.summaryRow}>
                      <span className={ds.summaryLabel}>Selected Date:</span>
                      <span className={ds.summaryValue}>
                        {selectedDate
                          ? selectedDate.toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "Not selected"}
                      </span>
                    </div>

                    <div className={ds.summaryRow}>
                      <span className={ds.summaryLabel}>Selected Time:</span>
                      <span className={ds.summaryValue}>
                        {selectedSlot || "Not selected"}
                      </span>
                    </div>

                    <div className={ds.summaryRow}>
                      <span className={ds.summaryLabel}>Consultation Fee:</span>
                      <span className={ds.feeDisplay}>₹{fee}</span>
                    </div>
                  </div>

                  {/* PAYMENT METHOD SELECTOR */}
                  <div className={ds.paymentContainer}>
                    <label className={ds.paymentLabel}>Payment:</label>
                    <div className={ds.paymentOptions}>
                      <label
                        className={`${ds.paymentOption} ${
                          paymentMethod === "Cash"
                            ? ds.paymentOptionSelected
                            : ds.paymentOptionUnselected
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="Cash"
                          checked={paymentMethod === "Cash"}
                          onChange={() => setPaymentMethod("Cash")}
                          className={ds.paymentRadio}
                        />
                        Cash
                      </label>
                      <label
                        className={`${ds.paymentOption} ${
                          paymentMethod === "Online"
                            ? ds.paymentOptionSelected
                            : ds.paymentOptionUnselected
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="Online"
                          checked={paymentMethod === "Online"}
                          onChange={() => setPaymentMethod("Online")}
                          className={ds.paymentRadio}
                        />
                        Online
                      </label>
                    </div>
                  </div>

                  {/* booking button  */}

                  <button
                    onClick={handleBooking}
                    disabled={!selectedDate || !selectedSlot || isSubmitting}
                    className={`${
                      !selectedDate || !selectedSlot || isSubmitting
                        ? ds.bookingButtonDisabled
                        : ds.bookingButtonEnabled
                    }`}
                    type="button"
                    className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 w-full py-3  text-md font-bold cursor-pointer  hover:scale-105 
                                                                     duration-300 bg-linear-to-tl from-fuchsia-600 to-fuchsia-400"
                  >
                    <span
                      className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                                                                       transition-transform duration-800 ease-in-out z-0 "
                    ></span>

                    <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                      <div className={ds.bookingButtonContent}>
                        <Phone className={ds.bookingIcon} />
                        <span>
                          {isSubmitting ? "Booking..." : "Confirm Booking"}
                        </span>
                      </div>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
