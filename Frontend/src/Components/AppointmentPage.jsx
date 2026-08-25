import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  appointmentPageStyles as as,
  cardStyles,
  badgeStyles,
  iconSize,
} from "../assets/dummyStyles";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import {
  BellIcon,
  CalendarDays,
  CheckCircle2,
  Clock,
  Clock10,
  ClockAlert,
  CreditCardIcon,
  HeartPulseIcon,
  Loader,
  WalletCards,
  XCircle,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { div } from "motion/react-client";

const MotionHeartPulse = motion(HeartPulseIcon);

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";
const API = axios.create({ baseURL: API_BASE });

// --- OPTIMIZED STATIC DICTIONARIES ---
const MONTHS_MAP = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function pad(n) {
  return String(n ?? 0).padStart(2, "0");
}

function parseDateTime(dateStr, timeStr) {
  if (!dateStr) return new Date();

  const fast = new Date(`${dateStr} ${timeStr}`);
  if (!isNaN(fast)) return fast;

  const parts = dateStr.split(" ");
  if (parts.length === 3) {
    const [d, m, y] = parts;
    const month = MONTHS_MAP[m] ?? 0;

    let [t, ampm] = (timeStr || "0:00").split(" ");
    let [hh, mm] = (t || "0:00").split(":");
    hh = Number(hh || 0);
    mm = Number(mm || 0);

    if (ampm === "PM" && hh !== 12) hh += 12;
    if (ampm === "AM" && hh === 12) hh = 0;

    return new Date(Number(y), month, Number(d), hh, mm);
  }

  const iso = new Date(dateStr);
  return !isNaN(iso) ? iso : new Date();
}

function computeStatus(item) {
  if (!item) return "Pending";

  // 1. ADMIN OVERRIDES: If the admin manually set a final status, respect it immediately
  if (item.status === "Canceled") return "Canceled";
  if (item.status === "Completed") return "Completed";

  // 2. RESCHEDULED ROUTING
  const now = new Date();
  if (
    item.status === "Rescheduled" &&
    item.rescheduledTo?.date &&
    item.rescheduledTo?.time
  ) {
    const dt = parseDateTime(item.rescheduledTo.date, item.rescheduledTo.time);
    return now >= dt ? "Completed" : "Rescheduled";
  }

  // 3. PAYMENT-BASED ROUTING (Only runs if admin hasn't completed/canceled it yet)
  if (item.payment === "Online") return "Confirmed"; // Online + Paid -> Shows Confirmed (Bell Icon)
  if (item.payment === "Cash") return "Pending"; // Cash -> Shows Pending (Clock Icon)

  // 4. FALLBACK BASELINE
  const targetDate = parseDateTime(item.date, item.time);
  if (now >= targetDate) return "Completed";

  if (item.status === "Confirmed") return "Confirmed";
  if (item.status === "Pending") return "Pending";

  return item.confirmed ? "Confirmed" : "Pending";
}

function normalizeRescheduled(rt) {
  if (!rt) return null;
  if (rt.date && rt.time) return { date: rt.date, time: rt.time };

  const hour = rt.hour ?? 0;
  const minute = rt.minute ?? 0;
  const ampm = rt.ampm || "";

  return {
    date: rt.date || rt.dateString || "",
    time:
      rt.time ||
      (rt.hour ? `${hour}:${pad(minute)} ${ampm}` : rt.timeString || ""),
  };
}

// --- YOUR ORIGINAL PAYMENT & STATUS BADGE COMPONENTS ---
const PaymentBadge = ({ payment }) => {
  return payment === "Online" ? (
    <span className={badgeStyles.paymentBadge.online}>
      <CreditCardIcon className={iconSize.small} /> Online
    </span>
  ) : (
    <span className={badgeStyles.paymentBadge.cash}>
      <WalletCards className={iconSize.small} /> Cash
    </span>
  );
};

const StatusBadge = ({ itemStatus }) => {
  if (itemStatus === "Completed")
    return (
      <span className={badgeStyles.statusBadge.completed}>
        <CheckCircle2 className={iconSize.small} /> Completed
      </span>
    );

  if (itemStatus === "Confirmed")
    return (
      <span className={badgeStyles.statusBadge.confirmed}>
        <BellIcon className={iconSize.small} /> Confirmed
      </span>
    );

  if (itemStatus === "Pending")
    return (
      <span className={badgeStyles.statusBadge.pending}>
        <Clock10 className={iconSize.small} /> Pending
      </span>
    );

  if (itemStatus === "Canceled")
    return (
      <span className={badgeStyles.statusBadge.canceled}>
        <XCircle className={iconSize.small} /> Canceled
      </span>
    );

  return (
    <span className={badgeStyles.statusBadge.default}>
      <CalendarDays className={iconSize.small} /> Rescheduled
    </span>
  );
};

// --- OPTIMIZED HOOKS AND DATA RETRIEVAL ---
export default function AppointmentPage() {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();

  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);

  const [doctorAppts, setDoctorAppts] = useState([]);
  const [serviceAppts, setServiceAppts] = useState([]);
  const [error, setError] = useState(null);

  // --- STABLE MEMOIZED API ACTIONS ---
  const loadDoctorAppointments = useCallback(async () => {
    if (!isLoaded) return;
    setLoadingDoctors(true);
    setError(null);

    try {
      const token = await getToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      let resp;
      try {
        resp = await API.get("/api/appointments/me", { headers });
      } catch (err) {
        if (user?.id) {
          // Fallback debug line route
          resp = await API.get(`/api/appointments/me?createdBy=${user.id}`, {
            headers,
          });
        } else {
          throw err;
        }
      }

      const fetched =
        resp?.data?.appointments ?? resp?.data?.data ?? resp?.data ?? [];
      const arr = Array.isArray(fetched) ? fetched : [];

      const doctors = arr.filter(
        (a) => a.doctorId !== undefined || !!a.doctorName || !a.serviceId,
      );
      setDoctorAppts(doctors);
    } catch (err) {
      console.error("Doctor parsing thread exception:", err);
      setError("Failed to sync structural doctor metrics.");
    } finally {
      setLoadingDoctors(false);
    }
  }, [isLoaded, getToken, user?.id]);

  const loadServiceAppointments = useCallback(async () => {
    if (!isLoaded) return;
    setLoadingServices(true);
    setError(null);

    try {
      const token = await getToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      let resp;
      try {
        resp = await API.get("/api/service-appointments/me", { headers });
      } catch (err) {
        if (user?.id) {
          resp = await API.get(
            `/api/service-appointments/me?createdBy=${user.id}`,
            { headers },
          );
        } else {
          throw err;
        }
      }

      const fetched =
        resp?.data?.appointments ?? resp?.data?.data ?? resp?.data ?? [];
      setServiceAppts(Array.isArray(fetched) ? fetched : []);
    } catch (err) {
      console.error("Service parsing thread exception:", err);
      setError("Failed to sync structural service metrics.");
    } finally {
      setLoadingServices(false);
    }
  }, [isLoaded, getToken, user?.id]);

  useEffect(() => {
    if (isSignedIn) {
      loadDoctorAppointments();
      loadServiceAppointments();
    }
  }, [isSignedIn, loadDoctorAppointments, loadServiceAppointments]);

  // --- O(N) IN-LINE PIPELINE ACCELERATORS ---
  const appointmentData = useMemo(() => {
    const len = doctorAppts.length;
    const result = new Array(len);

    for (let i = 0; i < len; i++) {
      const a = doctorAppts[i];
      const doctorObj =
        typeof a.doctorId === "object" && a.doctorId ? a.doctorId : {};

      let time = a.time || "";
      if (!time && a.hour !== undefined && a.ampm) {
        time = `${a.hour}:${pad(a.minute)} ${a.ampm}`;
      }

      const mappedItem = {
        id: a._id || a.id || `dr-mock-${i}`,
        token: a.token || "N/A",
        image:
          doctorObj.imageUrl ||
          doctorObj.image ||
          doctorObj.avatar ||
          a.doctorImage?.url ||
          a.doctorImage ||
          "",
        doctor: String(
          doctorObj.name || a.doctorName || a.doctor || "Specialist",
        ).trim(),
        patientName: a.patientName || a.patient || "Patient",
        specialization:
          doctorObj.specialization || a.specialization || a.speciality || "",
        experience: doctorObj.experience || a.experience || "",
        date: a.date || "",
        time,
        payment: a.payment?.method || "Cash",
        status:
          a.status || (a.payment?.status === "Paid" ? "Confirmed" : "Pending"),
        rescheduledTo: normalizeRescheduled(
          a.rescheduledTo || {
            date: a.rescheduledDate,
            time: a.rescheduledTime,
          },
        ),
      };

      mappedItem.status = computeStatus(mappedItem);
      result[i] = mappedItem;
    }
    return result;
  }, [doctorAppts]);

  const serviceData = useMemo(() => {
    const len = serviceAppts.length;
    const result = new Array(len);

    for (let i = 0; i < len; i++) {
      const s = serviceAppts[i];
      const svc =
        typeof s.serviceId === "object" && s.serviceId ? s.serviceId : {};

      let time = s.time || "";
      if (!time && s.hour !== undefined && s.ampm) {
        time = `${s.hour}:${pad(s.minute)} ${s.ampm}`;
      }

      const mappedItem = {
        id: s._id || s.id || `srv-mock-${i}`,
        image:
          svc.imageUrl ||
          svc.image ||
          s.serviceImage?.url ||
          s.serviceImage ||
          "",
        name: s.serviceName || svc.name || svc.title || "Service",
        patientName: s.patientName || s.patient || "Patient",
        price: s.fees ?? s.amount ?? s.price ?? 0,
        date: s.date || "",
        time,
        payment: s.payment?.method || "Cash",
        status:
          s.status || (s.payment?.status === "Paid" ? "Confirmed" : "Pending"),
        rescheduledTo: normalizeRescheduled(s.rescheduledTo || null),
      };

      mappedItem.status = computeStatus(mappedItem);
      result[i] = mappedItem;
    }
    return result;
  }, [serviceAppts]);

  return (
    <>
      <div className={as.pageContainer}>
        <Toaster position="top-right" />
        <div className={as.maxWidthContainer}>
          {/* Header title */}
          <h1
            className={`${as.doctorTitle} flex items-center justify-center gap-2`}
          >
            <div>
              {"Your Doctor Appointments".split("").map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl sm:text-[20px] md:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-bl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
                  scale: [1, 1.2, 1],
                  color: ["#9333ea", "#e11d48", "#701a75", "#9333ea"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              />
            </span>
          </h1>

          {loadingDoctors && (
            <div className={as.loadingText}>
              <Loader
                size={22}
                className="animate-spin text-zinc-800 text-center"
              />{" "}
              <span> Loading....</span>
            </div>
          )}

          {!loadingDoctors && appointmentData.length === 0 && (
            <div className={as.emptyStateText}>
              No doctor appointments found.
            </div>
          )}

          {/* Doctors appointment cards */}
          <div className={as.doctorGrid}>
            {appointmentData.map((item) => (
              <motion.div
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 3 }}
                key={item.id}
                className={cardStyles.doctorCard}
              >
                <div className={cardStyles.doctorImageContainer}>
                  <img
                    src={item.image || "/placeholder-doctor.png"}
                    alt={item.doctor}
                    className={cardStyles.image}
                    loading="lazy"
                  />
                </div>

                <h2 className={cardStyles.doctorName}>{item.doctor}</h2>

                <div className={cardStyles.specialization}>
                  {item.specialization}
                  {""}

                  {item.experience ? `●${item.experience}` : ""}
                  <div className="mt-2">
                    <span className="text-[14px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-800">
                      Token # {item.token}
                    </span>
                  </div>
                </div>

                <p className={cardStyles.dateContainer}>
                  <CalendarDays className={iconSize.medium} />
                  {item.date}
                </p>

                <p className={cardStyles.timeContainer}>
                  <ClockAlert className={iconSize.medium} />
                  {item.time}
                </p>

                <div className={cardStyles.badgesContainer}>
                  <PaymentBadge payment={item.payment} />

                  <StatusBadge itemStatus={item.status} />
                </div>

                {item.status === "Rescheduled" && item.rescheduledTo ? (
                  <div className={cardStyles.rescheduledText}>
                    Rescheduled to {""}
                    <span className={cardStyles.rescheduledSpan}>
                      {item.rescheduledTo.date}:{item.rescheduledTo.time}
                    </span>
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Serrvice  Appointments Section */}

          {/* Header title */}
          <h2
            className={`${as.serviceTitle} flex items-center justify-center gap-2`}
          >
            <div>
              {"Your Booked Services".split("").map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl sm:text-[20px] md:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-l from-fuchsia-700 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
                  scale: [1, 1.2, 1],
                  color: ["#9333ea", "#e11d48", "#701a75", "#32bcdb"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              />
            </span>
          </h2>

          {loadingServices && (
            <div className={as.serviceLoadingText}>
              <Loader
                size={22}
                className="animate-spin text-zinc-800 text-center"
              />{" "}
              <span> Loading....</span>
            </div>
          )}

          {!loadingServices && serviceData.length === 0 && (
            <div className={as.serviceEmptyStateText}>
              No Service bookings found.
            </div>
          )}

          {/* Services bookin card */}

          <div className={as.serviceGrid}>
            {serviceData.map((srv) => (
              <div key={srv.id} className={cardStyles.serviceCard}>
                <div className={cardStyles.serviceImageContainer}>
                  <img
                    src={srv.image || "/placeholder-service.png"}
                    alt={srv.name}
                    className={cardStyles.image}
                    loading="lazy"
                  />
                </div>

                <h3 className={cardStyles.serviceName}>{srv.name}</h3>

                <p className={cardStyles.price}>₹{srv.price}</p>

                <p className={cardStyles.serviceDateContainer}>
                  <CalendarDays className={iconSize.medium} /> {srv.date}
                </p>

                <p className={cardStyles.serviceTimeContainer}>
                  <Clock className={iconSize.medium} /> {srv.time}
                </p>

                <div className={cardStyles.badgesContainer}>
                  <PaymentBadge payment={srv.payment} />
                  <StatusBadge itemStatus={srv.status} />
                </div>

                {srv.status === "Rescheduled" && srv.rescheduledTo ? (
                  <div className={cardStyles.serviceRescheduledText}>
                    Rescheduled to{" "}
                    <span className={cardStyles.rescheduledSpan}>
                      {srv.rescheduledTo.date} : {srv.rescheduledTo.time}
                    </span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
