import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle,
  XCircle,
  Users,
  Phone,
  BadgeIndianRupee,
  Stethoscope,
  CloudBackupIcon,
  Loader,
  Mail,
  TrendingUp,
  PieChart as PieIcon,
  Activity,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { dashboardStyles as ds } from "../assets/dummyStyles";

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

function parseDateTime(date, time) {
  return new Date(`${date}T${time}:00`);
}

function formatTimeAMPM(time24) {
  if (!time24) return "";
  const [hh, mm] = time24.split(":");
  let h = parseInt(hh, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${mm} ${ampm}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

function backendToFrontendStatus(s) {
  if (!s) return "pending";
  const v = String(s).toLowerCase();
  if (v === "pending") return "pending";
  if (v === "confirmed") return "confirmed";
  if (v === "completed") return "complete";
  if (v === "canceled" || v === "cancelled") return "cancelled";
  if (v === "rescheduled") return "rescheduled";
  return v;
}

function frontendToBackendStatus(fs) {
  if (!fs) return "Pending";
  const v = String(fs).toLowerCase();
  if (v === "pending") return "Pending";
  if (v === "confirmed") return "Confirmed";
  if (v === "complete") return "Completed";
  if (v === "cancelled") return "Canceled";
  if (v === "rescheduled") return "Rescheduled";
  return fs;
}

function to24Hour(timeStr) {
  if (!timeStr) return "00:00";
  const m = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return timeStr;
  let hh = Number(m[1]);
  const mm = m[2];
  const ampm = m[3];
  if (!ampm) {
    return `${String(hh).padStart(2, "0")}:${mm}`;
  }
  const up = ampm.toUpperCase();
  if (up === "AM") {
    if (hh === 12) hh = 0;
  } else {
    if (hh !== 12) hh += 12;
  }
  return `${String(hh).padStart(2, "0")}:${mm}`;
}

function to12HourFrom24(hhmm) {
  if (!hhmm) return "12:00 AM";
  const [hh, mm] = hhmm.split(":").map(Number);
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(h12)}:${String(mm).padStart(2, "0")} ${ampm}`;
}

function normalizeAppointment(a) {
  if (!a) return null;
  const id = a._id || a.id || String(Math.random()).slice(2);
  const token = a.token || "N/A";
  const patient = a.patientName || a.patient || a.name || "Unknown";
  const age = a.age ?? a.patientAge ?? "";
  const gender = a.gender || "";

  const patientEmail =
    (a.patientId &&
      typeof a.patientId === "object" &&
      (a.patientId.email || a.patientId.patientEmail)) ||
    (a.userId && typeof a.userId === "object" && a.userId.email) ||
    a.patientEmail ||
    a.email ||
    "";

  const doctorName =
    (a.doctorId && typeof a.doctorId === "object" && a.doctorId.name) ||
    a.doctorName ||
    a.doctor ||
    "Doctor";

  const doctorImage =
    (a.doctorId && typeof a.doctorId === "object" && a.doctorId.imageUrl) ||
    a.doctorImage ||
    a.doctorImageUrl ||
    "";

  const speciality =
    (a.doctorId && (a.doctorId.specialization || a.doctorId.speciality)) ||
    a.speciality ||
    a.specialization ||
    "";
  const mobile = a.mobile || a.phone || "";
  const fee = Number(a.fees ?? a.fee ?? a.payment?.amount ?? 0) || 0;
  const date = a.date || (a.slot && a.slot.date) || "";
  const rawTime =
    a.time ||
    (a.slot && a.slot.time) ||
    (a.hour != null && a.minute != null
      ? `${String(a.hour).padStart(2, "0")}:${String(a.minute).padStart(2, "0")}`
      : "");
  const time24 = to24Hour(rawTime);

  const paymentMethod = a.payment?.method || "Cash";
  const rawStatus = String(a.status || "").trim();

  let calculatedStatus = "pending";

  if (
    rawStatus === "Completed" ||
    rawStatus === "Canceled" ||
    rawStatus === "Rescheduled"
  ) {
    calculatedStatus = backendToFrontendStatus(rawStatus);
  } else if (paymentMethod === "Online") {
    calculatedStatus = "confirmed";
  } else if (paymentMethod === "Cash") {
    calculatedStatus = "pending";
  } else {
    calculatedStatus = backendToFrontendStatus(rawStatus || "Pending");
  }

  return {
    id,
    token,
    patient,
    age,
    gender,
    patientEmail,
    doctorName,
    doctorImage,
    speciality,
    mobile,
    date,
    time: time24,
    fee,
    status: calculatedStatus,
    raw: a,
  };
}

export default function DashboardPage({ apiBase }) {
  const params = useParams();
  const location = useLocation();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartMetric, setChartMetric] = useState("earnings");

  location.search;
  const API = apiBase || API_BASE;
  const doctorId = params.id;

  async function fetchAppointments() {
    setLoading(true);
    setError(null);
    try {
      const basePath = `${API}/api/appointments/doctor/${encodeURIComponent(
        doctorId,
      )}`;
      const res = await fetch(basePath);

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body?.message || `Failed to fetch appointments (${res.status})`,
        );
      }
      const body = await res.json();
      const list = Array.isArray(body.appointments)
        ? body.appointments
        : Array.isArray(body)
          ? body
          : (body.items ?? body.data ?? []);

      const normalized = (Array.isArray(list) ? list : [])
        .map(normalizeAppointment)
        .filter(Boolean);

      setAppointments(normalized);
    } catch (err) {
      console.error("fetchAppointments:", err);
      setError(err.message || "Failed to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAppointments();
  }, [API, doctorId]);

  const sorted = useMemo(() => {
    return [...appointments].sort(
      (a, b) => parseDateTime(b.date, b.time) - parseDateTime(a.date, a.time),
    );
  }, [appointments]);

  const top8 = sorted.slice(0, 12);
  const totalAppointments = appointments.length;

  const timelineChartData = useMemo(() => {
    const map = {};
    const chronological = [...appointments].sort(
      (a, b) => parseDateTime(a.date, a.time) - parseDateTime(b.date, b.time),
    );

    chronological.forEach((item) => {
      if (!item.date) return;
      const rawDateKey = item.date;
      if (!map[rawDateKey]) {
        map[rawDateKey] = {
          rawDate: rawDateKey,
          date: formatDate(rawDateKey),
          earnings: 0,
          appointmentsCount: 0,
        };
      }
      if (item.status === "complete") {
        map[rawDateKey].earnings += Number(item.fee) || 0;
      }
      map[rawDateKey].appointmentsCount += 1;
    });

    return Object.values(map);
  }, [appointments]);

  const statusPieData = useMemo(() => {
    const counts = {
      complete: 0,
      confirmed: 0,
      pending: 0,
      cancelled: 0,
      rescheduled: 0,
    };

    appointments.forEach((a) => {
      if (counts[a.status] !== undefined) {
        counts[a.status] += 1;
      }
    });

    return [
      {
        name: "Completed",
        value: counts.complete,
        color: "#22c55e",
        gradient: "from-emerald-400 via-green-500 to-teal-600",
      },
      {
        name: "Confirmed",
        value: counts.confirmed,
        color: "#3b82f6",
        gradient: "from-blue-500 via-indigo-500 to-sky-600",
      },
      {
        name: "Pending",
        value: counts.pending,
        color: "#f59e0b",
        gradient: "from-amber-400 to-orange-500",
      },
      {
        name: "Cancelled",
        value: counts.cancelled,
        color: "#ef4444",
        gradient: "from-red-500 via-rose-500 to-pink-600",
      },
      {
        name: "Rescheduled",
        value: counts.rescheduled,
        color: "#8b5cf6",
        gradient: "from-purple-500 to-indigo-600",
      },
    ].filter((item) => item.value > 0);
  }, [appointments]);

  async function updateStatusRemote(id, newStatusFrontend) {
    const appt = appointments.find((p) => p.id === id);
    if (!appt) return;
    if (appt.status === "complete" || appt.status === "cancelled") return;

    const backendStatus = frontendToBackendStatus(newStatusFrontend);
    setAppointments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: newStatusFrontend } : p)),
    );

    try {
      const res = await fetch(`${API}/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: backendStatus }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body?.message || `Status update failed (${res.status})`,
        );
      }
      const data = await res.json();
      const updated = data.appointment || data;

      setAppointments((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const mergedRaw = { ...(p.raw || {}), ...(updated || {}) };
          const normalized = normalizeAppointment(mergedRaw);
          if (normalized) return normalized;
          return {
            ...p,
            status: backendToFrontendStatus(updated.status || backendStatus),
            raw: mergedRaw,
          };
        }),
      );
    } catch (err) {
      console.error("updateStatusRemote:", err);
      setAppointments((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: appt.status } : p)),
      );
      setError(err.message || "Failed to update status");
    }
  }

  async function rescheduleRemote(id, newDate, newTime24) {
    const appt = appointments.find((p) => p.id === id);
    if (!appt) return;
    if (appt.status === "complete" || appt.status === "cancelled") return;

    const hhmm = newTime24;
    const time12 = to12HourFrom24(hhmm);
    setAppointments((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, date: newDate, time: hhmm, status: "rescheduled" }
          : p,
      ),
    );

    try {
      const res = await fetch(`${API}/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: newDate, time: time12 }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || `Reschedule failed (${res.status})`);
      }
      const data = await res.json();
      const updated = data.appointment || data;

      setAppointments((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const mergedRaw = { ...(p.raw || {}), ...(updated || {}) };
          const normalized = normalizeAppointment(mergedRaw);
          if (normalized) return normalized;
          return {
            ...p,
            date: newDate,
            time: hhmm,
            status: backendToFrontendStatus(updated.status || "Rescheduled"),
            raw: mergedRaw,
          };
        }),
      );
    } catch (err) {
      console.error("rescheduleRemote:", err);
      setError(err.message || "Failed to reschedule");
      await fetchAppointments();
    }
  }

  function updateStatus(id, newStatus) {
    updateStatusRemote(id, newStatus);
  }

  function updateDateTime(id, newDate, newTime) {
    rescheduleRemote(id, newDate, newTime);
  }

  const doctorNameFromData =
    appointments[0]?.raw?.doctorId?.name ||
    appointments[0]?.raw?.doctorName ||
    null;

  return (
    <div className={ds.pageContainer}>
      <div className={ds.contentWrapper}>
        <div className={ds.headerContainer}>
          <div>
            <div className="flex items-start gap-2 sm:items-center sm:gap-3">
              <h1 className={ds.headerTitle}>
                {doctorNameFromData
                  ? `${doctorNameFromData} — Dashboard`
                  : doctorId
                    ? `Doctor Dashboard`
                    : "Doctor Dashboard"}
              </h1>

              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  color: [
                    "#3b82f6",
                    "#a855f7",
                    "#06b6d4",
                    "#ec4899",
                    "#3b82f6",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex-shrink-0 mt-11 sm:mt-0"
              >
                <Stethoscope
                  className="w-5 h-5 xs:w-6 xs:h-6 md:w-8 md:h-8"
                  strokeWidth={2.5}
                />
              </motion.div>
            </div>

            <p className={ds.headerSubtitle}>
              {doctorId
                ? `Futuristic glass dashboard for doctor ${doctorId}`
                : "Immersive clinic metrics with yellow earnings & blue bookings matching their graph themes"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className={ds.headerInfo}>
              {loading ? (
                <Loader size={20} className="animate-spin text-rose-500" />
              ) : (
                <span className="flex items-center gap-1.5 font-bold text-rose-600">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  {appointments.length} Live Sync
                </span>
              )}
            </div>
            <button
              onClick={() => fetchAppointments()}
              className={ds.refreshButton}
            >
              <CloudBackupIcon size={18} />
            </button>
          </div>
        </div>

        {/* --- ANALYTICS SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-8">
          {/* Main Timeline Chart: Deep Dark Blue Glass + ChartBlue & Fuchsia Mix for Title/Doctor Name + Icon Box 1 Glow */}
          <div className="lg:col-span-2 relative bg-gradient-to-tr from-slate-800 via-blue-950/90 to-slate-700 backdrop-blur-3xl p-6 rounded-3xl shadow-2xl shadow-blue-950/60 text-white border border-blue-500/30">
            <div className="absolute top-0 right-0 -mt-6 -mr-6 w-56 h-56 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-6 -ml-6 w-56 h-56 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
              <div className="flex items-center gap-3">
                {/* Icon Box 1: ChartBlue to Fuchsia Mix Glow */}
                <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-fuchsia-700 text-white  border border-fuchsia-400/40 backdrop-blur-md">
                  <Zap className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold tracking-wide">
                      <span className="bg-gradient-to-tl from-blue-600 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                        Medinova Performance
                      </span>{" "}
                      {/* Doctor Name with chartblue to fuchsia mix gradient */}
                      <span className="bg-gradient-to-br from-blue-400 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent font-extrabold">
                        ({doctorNameFromData || "Dr. Specialist"})
                      </span>
                    </h3>
                    <span className="flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30">
                      <Sparkles className="w-3 h-3" /> Live
                    </span>
                  </div>
                  <p className="text-xs text-blue-200/90">
                    Advanced chronological revenue & volume analytics
                  </p>
                </div>
              </div>

              {/* Metric Toggle Pills matching graph themes: Earnings (Yellow) & Bookings (Blue) */}
              <div className="flex bg-slate-900/80 p-1.5 rounded-2xl border border-blue-500/30 backdrop-blur-md self-start sm:self-auto shadow-lg">
                <button
                  onClick={() => setChartMetric("earnings")}
                  className={`px-4 py-1.5 text-xs font-extrabold rounded-xl transition-all duration-300 ${
                    chartMetric === "earnings"
                      ? "cursor-pointer bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/40"
                      : " cursor-pointer text-amber-200/70 hover:text-white"
                  }`}
                >
                  Earnings (₹)
                </button>
                <button
                  onClick={() => setChartMetric("appointmentsCount")}
                  className={`px-4 py-1.5 text-xs font-extrabold rounded-xl transition-all duration-300 ${
                    chartMetric === "appointmentsCount"
                      ? "cursor-pointer bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-600 text-white shadow-lg shadow-blue-500/40"
                      : "cursor-pointer text-blue-200/70 hover:text-white"
                  }`}
                >
                  Bookings
                </button>
              </div>
            </div>

            <div className="h-64 w-full relative z-10">
              {timelineChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={timelineChartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="neonYellowAmber"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#f59e0b"
                          stopOpacity={0.85}
                        />
                        <stop
                          offset="95%"
                          stopColor="#d97706"
                          stopOpacity={0.0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="neonBlueBooking"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#3b82f6"
                          stopOpacity={0.85}
                        />
                        <stop
                          offset="95%"
                          stopColor="#1d4ed8"
                          stopOpacity={0.0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="rgba(245, 158, 11, 0.15)"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: "#fde68a" }}
                      tickLine={false}
                      axisLine={{ stroke: "rgba(245,158,11,0.3)" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#fde68a" }}
                      tickLine={false}
                      axisLine={{ stroke: "rgba(245,158,11,0.3)" }}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#020617",
                        borderRadius: "14px",
                        color: "#fff",
                        border: "1px solid rgba(245, 158, 11, 0.5)",
                        boxShadow: "0 25px 35px -5px rgba(0, 0, 0, 0.7)",
                      }}
                      formatter={(val) => [
                        chartMetric === "earnings"
                          ? `₹${val}`
                          : `${val} appointments`,
                        chartMetric === "earnings"
                          ? "Total Revenue"
                          : "Total Flow",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey={chartMetric}
                      stroke={
                        chartMetric === "earnings" ? "#f59e0b" : "#3b82f6"
                      }
                      strokeWidth={3.5}
                      fillOpacity={1}
                      fill={
                        chartMetric === "earnings"
                          ? "url(#neonYellowAmber)"
                          : "url(#neonBlueBooking)"
                      }
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-amber-200/60 text-sm italic">
                  Waiting for timeline data streams...
                </div>
              )}
            </div>
          </div>

          {/* Futuristic Donut Chart Card (Deep Dark Blue Glass) */}
          <div className="lg:col-span-1 bg-gradient-to-br from-slate-800 via-blue-950/90 to-slate-700 backdrop-blur-3xl p-6 rounded-3xl shadow-2xl shadow-blue-950/60 text-white border border-blue-500/30 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute  top-0 right-0 w-36 h-36 bg-fuchsia-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-3 mb-2">
                {/* Icon Box 2: Different Mix Glow Blue Pink Color */}
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-pink-500 text-white shadow-md shadow-cyan-500/30 border border-cyan-300/40">
                  <PieIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold bg-gradient-to-br from-blue-700 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                    Status Spectrum
                  </h3>
                  <p className="text-xs text-blue-200/90">
                    Green completed & Red cancel analysis
                  </p>
                </div>
              </div>
            </div>

            <div className="h-48 w-full flex items-center justify-center my-2 relative">
              {statusPieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {statusPieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke="#020617"
                          strokeWidth={3}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#020617",
                        borderRadius: "12px",
                        color: "#fff",
                        border: "1px solid rgba(59,130,246,0.4)",
                        boxShadow: "0 10px 20px -3px rgba(0,0,0,0.7)",
                      }}
                      formatter={(val, name) => [`${val} records`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-blue-200/60 text-sm">
                  No status distribution found
                </div>
              )}
            </div>

            {/* Custom Interactive Gradient Pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-3 border-t border-blue-500/25">
              {statusPieData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-100 bg-slate-900/80 border border-blue-500/30 px-2.5 py-1 rounded-xl shadow-sm backdrop-blur-md"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${item.gradient}`}
                  />
                  <span>{item.name}:</span>
                  <span className="text-white font-extrabold">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* --- END ANALYTICS SECTION --- */}

        <div className={ds.appointmentsContainer}>
          <div className={ds.appointmentsHeader}>
            <h2 className={ds.appointmentsTitle}>Latest Appointments</h2>
            <div className="flex items-center gap-3">
              <div className={ds.appointmentsTotal}>
                <Users className={ds.totalIcon} />
                <span>{totalAppointments} total</span>
              </div>
            </div>
          </div>

          <div className={ds.cardsGrid}>
            {top8.map((a) => (
              <div key={a.id} className={ds.appointmentCard}>
                <div className={ds.cardHeader}>
                  <div className={ds.cardAvatar}>
                    {a.doctorImage ? (
                      <img
                        src={a.doctorImage}
                        alt={a.doctorName}
                        onError={(e) =>
                          (e.currentTarget.style.display = "none")
                        }
                        className={ds.cardAvatarImage}
                      />
                    ) : (
                      <div className={ds.cardAvatarFallback}>
                        {(a.doctorName || "D").charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className={ds.cardContent}>
                    <div className="flex items-center justify-between">
                      <div className={ds.cardPatientName}>{a.patient}</div>
                      <span className="text-[14px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-300">
                        Token # {a.token}
                      </span>
                    </div>
                    <div className={ds.cardPatientInfo}>
                      {a.age} yrs · {a.gender}
                    </div>
                    <div className={ds.cardDoctorInfo}>
                      <span className={ds.cardDoctorName}>{a.doctorName}</span>
                    </div>
                    <div className={ds.cardSpeciality}>{a.speciality}</div>

                    {/* Phone Number Field */}
                    <div className={ds.cardPhoneContainer}>
                      <Phone className={ds.cardPhoneIcon} />
                      <span>{a.mobile || "N/A"}</span>
                    </div>

                    {/* Patient Email Field */}
                    {a.patientEmail && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                        <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <span className="truncate">{a.patientEmail}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className={ds.dateTimeContainer}>
                  <div className={ds.dateText}>{formatDate(a.date)}</div>
                  <div className={ds.timeText}>{formatTimeAMPM(a.time)}</div>
                </div>

                <div>
                  <div className={ds.cardFooter}>
                    <div className={ds.feeText}>₹{a.fee}</div>

                    <div className={ds.statusContainer}>
                      <StatusBadge status={a.status} />
                      <StatusSelect
                        appointment={a}
                        onChange={(s) => updateStatus(a.id, s)}
                      />
                    </div>

                    <div className="mt-2 w-full">
                      <RescheduleButton
                        appointment={a}
                        onReschedule={(newDate, newTime) =>
                          updateDateTime(a.id, newDate, newTime)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={ds.showMoreContainer}>
            <Link
              to={
                doctorId
                  ? `/doctor-admin/${doctorId}/appointments`
                  : "/appointments"
              }
              className={ds.showMoreButton}
            >
              Show more
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const base = ds.statusBadgeBase;
  if (status === "complete")
    return (
      <span
        className={`${base} bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 text-white font-extrabold shadow-sm shadow-emerald-400/30 border border-emerald-300`}
      >
        Completed
      </span>
    );
  if (status === "cancelled")
    return (
      <span
        className={`${base} bg-gradient-to-r from-red-500 via-rose-500 to-pink-600 text-white font-extrabold shadow-sm shadow-red-500/30 border border-red-400`}
      >
        Cancelled
      </span>
    );
  if (status === "confirmed")
    return (
      <span
        className={`${base} bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-600 text-white font-extrabold shadow-sm shadow-blue-500/30 border border-blue-400`}
      >
        Confirmed
      </span>
    );
  if (status === "rescheduled")
    return (
      <span
        className={`${base} bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-extrabold shadow-sm`}
      >
        Rescheduled
      </span>
    );
  return (
    <span
      className={`${base} bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold`}
    >
      Pending
    </span>
  );
}

function StatusSelect({ appointment, onChange }) {
  const terminal =
    appointment.status === "complete" || appointment.status === "cancelled";

  if (appointment.status === "rescheduled") {
    return (
      <select
        value={appointment.status}
        onChange={(e) => onChange(e.target.value)}
        className={`${ds.statusSelect} ${
          terminal ? ds.statusSelectDisabled : ds.statusSelectEnabled
        }`}
        title="Change status (only Completed or Cancelled allowed after reschedule)"
      >
        <option value="rescheduled" disabled>
          Rescheduled
        </option>
        <option value="complete">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    );
  }

  const options = [
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "complete", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  return (
    <select
      value={appointment.status}
      onChange={(e) => onChange(e.target.value)}
      disabled={terminal}
      className={`${ds.statusSelect} ${
        terminal ? ds.statusSelectDisabled : ds.statusSelectEnabled
      }`}
      title={terminal ? "Status cannot be changed" : "Change status"}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="text-sm">
          {opt.label}
        </option>
      ))}
    </select>
  );
}

function RescheduleButton({ appointment, onReschedule }) {
  const terminal =
    appointment.status === "complete" || appointment.status === "cancelled";
  const [editing, setEditing] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const minDate = React.useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  React.useEffect(() => {
    const apptRaw = appointment.date ? String(appointment.date) : "";
    const apptDate = apptRaw.slice(0, 10);

    setDate(apptDate && apptDate >= minDate ? apptDate : minDate);
    setTime(appointment.time || "09:00");
  }, [appointment.date, appointment.time, minDate]);

  function save() {
    if (!date || !time) return;
    if (date < minDate) {
      setDate(minDate);
      return;
    }
    onReschedule(date, time);
    setEditing(false);
  }

  function cancel() {
    const apptRaw = appointment.date ? String(appointment.date) : "";
    const apptDate = apptRaw.slice(0, 10);
    setDate(apptDate && apptDate >= minDate ? apptDate : minDate);
    setTime(appointment.time || "09:00");
    setEditing(false);
  }

  return (
    <div className="w-full">
      {!editing ? (
        <div className="flex justify-end">
          <button
            onClick={() => setEditing(true)}
            disabled={terminal}
            title={
              terminal ? "Cannot reschedule completed/cancelled" : "Reschedule"
            }
            className={`${ds.rescheduleButton} ${
              terminal
                ? ds.rescheduleButtonDisabled
                : ds.rescheduleButtonEnabled
            }`}
          >
            Reschedule
          </button>
        </div>
      ) : (
        <div className={ds.rescheduleForm}>
          <input
            type="date"
            value={date}
            min={minDate}
            onChange={(e) => setDate(e.target.value)}
            className={ds.rescheduleDateInput}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={ds.rescheduleTimeInput}
          />
          <div className={ds.rescheduleButtons}>
            <button onClick={save} className={ds.saveButton}>
              Save
            </button>
            <button onClick={cancel} className={ds.cancelButton}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

//////////////////////////////////////////////////////////////////////////////////////////

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useParams, useLocation } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   Calendar,
//   CheckCircle,
//   XCircle,
//   Users,
//   Phone,
//   BadgeIndianRupee,
//   Stethoscope,
//   Loader2,
//   CloudBackupIcon,
//   Loader,
//   Mail, // ADDED: Icon for patient email/contact info
// } from "lucide-react";
// import { dashboardStyles as ds } from "../assets/dummyStyles";

// const API_BASE = "http://localhost:4000";

// function parseDateTime(date, time) {
//   return new Date(`${date}T${time}:00`);
// }

// function formatTimeAMPM(time24) {
//   if (!time24) return "";
//   const [hh, mm] = time24.split(":");
//   let h = parseInt(hh, 10);
//   const ampm = h >= 12 ? "PM" : "AM";
//   h = h % 12 || 12;
//   return `${h}:${mm} ${ampm}`;
// }

// function formatDate(dateStr) {
//   if (!dateStr) return "";
//   const d = new Date(`${dateStr}T00:00:00`);
//   return d.toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function backendToFrontendStatus(s) {
//   if (!s) return "pending";
//   const v = String(s).toLowerCase();
//   if (v === "pending") return "pending";
//   if (v === "confirmed") return "confirmed";
//   if (v === "completed") return "complete";
//   if (v === "canceled" || v === "cancelled") return "cancelled";
//   if (v === "rescheduled") return "rescheduled";
//   return v;
// }

// function frontendToBackendStatus(fs) {
//   if (!fs) return "Pending";
//   const v = String(fs).toLowerCase();
//   if (v === "pending") return "Pending";
//   if (v === "confirmed") return "Confirmed";
//   if (v === "complete") return "Completed";
//   if (v === "cancelled") return "Canceled";
//   if (v === "rescheduled") return "Rescheduled";
//   return fs;
// }

// function to24Hour(timeStr) {
//   if (!timeStr) return "00:00";
//   const m = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
//   if (!m) return timeStr;
//   let hh = Number(m[1]);
//   const mm = m[2];
//   const ampm = m[3];
//   if (!ampm) {
//     return `${String(hh).padStart(2, "0")}:${mm}`;
//   }
//   const up = ampm.toUpperCase();
//   if (up === "AM") {
//     if (hh === 12) hh = 0;
//   } else {
//     if (hh !== 12) hh += 12;
//   }
//   return `${String(hh).padStart(2, "0")}:${mm}`;
// }

// function to12HourFrom24(hhmm) {
//   if (!hhmm) return "12:00 AM";
//   const [hh, mm] = hhmm.split(":").map(Number);
//   const ampm = hh >= 12 ? "PM" : "AM";
//   const h12 = hh % 12 === 0 ? 12 : hh % 12;
//   return `${String(h12)}:${String(mm).padStart(2, "0")} ${ampm}`;
// }

// function normalizeAppointment(a) {
//   if (!a) return null;
//   const id = a._id || a.id || String(Math.random()).slice(2);
//   const token = a.token || "N/A";
//   const patient = a.patientName || a.patient || a.name || "Unknown";
//   const age = a.age ?? a.patientAge ?? "";
//   const gender = a.gender || "";

//   // ADDED: Extract patient email/contact details safely from populated user/patient objects or direct fields
//   const patientEmail =
//     (a.patientId &&
//       typeof a.patientId === "object" &&
//       (a.patientId.email || a.patientId.patientEmail)) ||
//     (a.userId && typeof a.userId === "object" && a.userId.email) ||
//     a.patientEmail ||
//     a.email ||
//     "";

//   const doctorName =
//     (a.doctorId && typeof a.doctorId === "object" && a.doctorId.name) ||
//     a.doctorName ||
//     a.doctor ||
//     "Doctor";

//   const doctorImage =
//     (a.doctorId && typeof a.doctorId === "object" && a.doctorId.imageUrl) ||
//     a.doctorImage ||
//     a.doctorImageUrl ||
//     "";

//   const speciality =
//     (a.doctorId && (a.doctorId.specialization || a.doctorId.speciality)) ||
//     a.speciality ||
//     a.specialization ||
//     "";
//   const mobile = a.mobile || a.phone || "";
//   const fee = Number(a.fees ?? a.fee ?? a.payment?.amount ?? 0) || 0;
//   const date = a.date || (a.slot && a.slot.date) || "";
//   const rawTime =
//     a.time ||
//     (a.slot && a.slot.time) ||
//     (a.hour != null && a.minute != null
//       ? `${String(a.hour).padStart(2, "0")}:${String(a.minute).padStart(2, "0")}`
//       : "");
//   const time24 = to24Hour(rawTime);

//   const paymentMethod = a.payment?.method || "Cash";
//   const rawStatus = String(a.status || "").trim();

//   let calculatedStatus = "pending";

//   if (
//     rawStatus === "Completed" ||
//     rawStatus === "Canceled" ||
//     rawStatus === "Rescheduled"
//   ) {
//     calculatedStatus = backendToFrontendStatus(rawStatus);
//   } else if (paymentMethod === "Online") {
//     calculatedStatus = "confirmed";
//   } else if (paymentMethod === "Cash") {
//     calculatedStatus = "pending";
//   } else {
//     calculatedStatus = backendToFrontendStatus(rawStatus || "Pending");
//   }

//   return {
//     id,
//     token,
//     patient,
//     age,
//     gender,
//     patientEmail, // ADDED
//     doctorName,
//     doctorImage,
//     speciality,
//     mobile,
//     date,
//     time: time24,
//     fee,
//     status: calculatedStatus,
//     raw: a,
//   };
// }

// export default function DashboardPage({ apiBase }) {
//   const params = useParams();
//   const location = useLocation();

//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   location.search;
//   const API = apiBase || API_BASE;

//   const doctorId = params.id;

//   async function fetchAppointments() {
//     setLoading(true);
//     setError(null);
//     try {
//       const basePath = `${API}/api/appointments/doctor/${encodeURIComponent(
//         doctorId,
//       )}`;
//       const url = `${basePath}`;
//       console.log(url);

//       const res = await fetch(url);

//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(
//           body?.message || `Failed to fetch appointments (${res.status})`,
//         );
//       }
//       const body = await res.json();
//       const list = Array.isArray(body.appointments)
//         ? body.appointments
//         : Array.isArray(body)
//           ? body
//           : (body.items ?? body.data ?? []);

//       const normalized = (Array.isArray(list) ? list : [])
//         .map(normalizeAppointment)
//         .filter(Boolean);

//       setAppointments(normalized);
//     } catch (err) {
//       console.error("fetchAppointments:", err);
//       setError(err.message || "Failed to load appointments");
//       setAppointments([]);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchAppointments();
//   }, [API, doctorId]);

//   const sorted = useMemo(() => {
//     return [...appointments].sort(
//       (a, b) => parseDateTime(b.date, b.time) - parseDateTime(a.date, a.time),
//     );
//   }, [appointments]);

//   const top8 = sorted.slice(0, 12);

//   const totalAppointments = appointments.length;
//   const completedAppointments = appointments.filter(
//     (a) => a.status === "complete",
//   ).length;
//   const cancelledAppointments = appointments.filter(
//     (a) => a.status === "cancelled",
//   ).length;
//   const totalEarnings = appointments
//     .filter((a) => a.status === "complete")
//     .reduce((s, a) => s + (Number(a.fee) || 0), 0);

//   async function updateStatusRemote(id, newStatusFrontend) {
//     const appt = appointments.find((p) => p.id === id);
//     if (!appt) return;
//     if (appt.status === "complete" || appt.status === "cancelled") return;

//     const backendStatus = frontendToBackendStatus(newStatusFrontend);
//     setAppointments((prev) =>
//       prev.map((p) => (p.id === id ? { ...p, status: newStatusFrontend } : p)),
//     );

//     try {
//       const res = await fetch(`${API}/api/appointments/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: backendStatus }),
//       });
//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(
//           body?.message || `Status update failed (${res.status})`,
//         );
//       }
//       const data = await res.json();
//       const updated = data.appointment || data;

//       setAppointments((prev) =>
//         prev.map((p) => {
//           if (p.id !== id) return p;

//           const mergedRaw = { ...(p.raw || {}), ...(updated || {}) };

//           const normalized = normalizeAppointment(mergedRaw);
//           if (normalized) return normalized;
//           return {
//             ...p,
//             status: backendToFrontendStatus(updated.status || backendStatus),
//             raw: mergedRaw,
//           };
//         }),
//       );
//     } catch (err) {
//       console.error("updateStatusRemote:", err);
//       setAppointments((prev) =>
//         prev.map((p) => (p.id === id ? { ...p, status: appt.status } : p)),
//       );
//       setError(err.message || "Failed to update status");
//     }
//   }

//   async function rescheduleRemote(id, newDate, newTime24) {
//     const appt = appointments.find((p) => p.id === id);
//     if (!appt) return;
//     if (appt.status === "complete" || appt.status === "cancelled") return;

//     const hhmm = newTime24;
//     const time12 = to12HourFrom24(hhmm);
//     setAppointments((prev) =>
//       prev.map((p) =>
//         p.id === id
//           ? { ...p, date: newDate, time: hhmm, status: "rescheduled" }
//           : p,
//       ),
//     );

//     try {
//       const res = await fetch(`${API}/api/appointments/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ date: newDate, time: time12 }),
//       });
//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(body?.message || `Reschedule failed (${res.status})`);
//       }
//       const data = await res.json();
//       const updated = data.appointment || data;

//       setAppointments((prev) =>
//         prev.map((p) => {
//           if (p.id !== id) return p;
//           const mergedRaw = { ...(p.raw || {}), ...(updated || {}) };

//           const normalized = normalizeAppointment(mergedRaw);
//           if (normalized) return normalized;
//           return {
//             ...p,
//             date: newDate,
//             time: hhmm,
//             status: backendToFrontendStatus(updated.status || "Rescheduled"),
//             raw: mergedRaw,
//           };
//         }),
//       );
//     } catch (err) {
//       console.error("rescheduleRemote:", err);
//       setError(err.message || "Failed to reschedule");
//       await fetchAppointments();
//     }
//   }

//   function updateStatus(id, newStatus) {
//     updateStatusRemote(id, newStatus);
//   }

//   function updateDateTime(id, newDate, newTime) {
//     rescheduleRemote(id, newDate, newTime);
//   }

//   const doctorNameFromData =
//     appointments[0]?.raw?.doctorId?.name ||
//     appointments[0]?.raw?.doctorName ||
//     null;

//   return (
//     <div className={ds.pageContainer}>
//       <div className={ds.contentWrapper}>
//         <div className={ds.headerContainer}>
//           <div>
//             <div className="flex items-start gap-2 sm:items-center sm:gap-3">
//               <h1 className={ds.headerTitle}>
//                 {doctorNameFromData
//                   ? `${doctorNameFromData} — Dashboard`
//                   : doctorId
//                     ? `Doctor Dashboard`
//                     : "Doctor Dashboard"}
//               </h1>

//               <motion.div
//                 animate={{
//                   scale: [1, 1.15, 1],
//                   color: ["#2563eb", "#06b6d4", "#a21caf", "#2563eb"],
//                 }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                 }}
//                 className="flex-shrink-0 mt-11 sm:mt-0"
//               >
//                 <Stethoscope
//                   className="w-5 h-5 xs:w-6 xs:h-6 md:w-8 md:h-8"
//                   strokeWidth={2.5}
//                 />
//               </motion.div>
//             </div>

//             <p className={ds.headerSubtitle}>
//               {doctorId
//                 ? `Showing appointments for doctor ${doctorId}`
//                 : "Overview of latest appointments & earnings"}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className={ds.headerInfo}>
//               {loading ? (
//                 <Loader size={20} className="animate-spin" />
//               ) : (
//                 `${appointments.length} total`
//               )}
//             </div>
//             <button
//               onClick={() => fetchAppointments()}
//               className={ds.refreshButton}
//             >
//               <CloudBackupIcon size={18} />
//             </button>
//           </div>
//         </div>

//         <div className={ds.statsGrid}>
//           <div className="bg-gradient-to-r from-blue-400 to-blue-950 rounded-full shadow-lg shadow-blue-500/20">
//             <StatCard
//               className="!bg-transparent"
//               title="Total Appointments"
//               value={<span className="text-blue-100">{totalAppointments}</span>}
//               icon={<Calendar className="w-6 h-6 text-cyan-500" />}
//             />
//           </div>
//           <div className="bg-gradient-to-bl from-orange-950 to-orange-400 rounded-full shadow-lg shadow-blue-500/20">
//             <StatCard
//               className="!bg-transparent"
//               title="Total Earnings"
//               value={<span className="text-orange-100">{totalEarnings}</span>}
//               icon={<BadgeIndianRupee className="w-6 h-6 text-orange-500" />}
//             />
//           </div>

//           <div className="bg-gradient-to-tr from-green-950 to-emerald-400 rounded-full shadow-lg shadow-blue-500/20">
//             <StatCard
//               className="!bg-transparent"
//               title="Completed"
//               value={
//                 <span className="text-green-100">{completedAppointments}</span>
//               }
//               icon={<CheckCircle className="w-6 h-6 text-green-600" />}
//             />
//           </div>

//           <div className="bg-gradient-to-b from-rose-950 to-pink-500 rounded-full shadow-lg shadow-blue-500/20">
//             <StatCard
//               className="!bg-transparent"
//               title="Cancelled"
//               value={
//                 <span className="text-rose-200">{cancelledAppointments}</span>
//               }
//               icon={<XCircle className="w-6 h-6 text-red-600" />}
//               accentTop={ds.accentTopRose}
//               accentBottom={ds.accentBottomRose}
//             />
//           </div>
//         </div>

//         <div className={ds.appointmentsContainer}>
//           <div className={ds.appointmentsHeader}>
//             <h2 className={ds.appointmentsTitle}>Latest Appointments</h2>
//             <div className="flex items-center gap-3">
//               <div className={ds.appointmentsTotal}>
//                 <Users className={ds.totalIcon} />
//                 <span>{totalAppointments} total</span>
//               </div>
//             </div>
//           </div>

//           <div className={ds.cardsGrid}>
//             {top8.map((a) => (
//               <div key={a.id} className={ds.appointmentCard}>
//                 <div className={ds.cardHeader}>
//                   <div className={ds.cardAvatar}>
//                     {a.doctorImage ? (
//                       <img
//                         src={a.doctorImage}
//                         alt={a.doctorName}
//                         onError={(e) =>
//                           (e.currentTarget.style.display = "none")
//                         }
//                         className={ds.cardAvatarImage}
//                       />
//                     ) : (
//                       <div className={ds.cardAvatarFallback}>
//                         {(a.doctorName || "D").charAt(0)}
//                       </div>
//                     )}
//                   </div>

//                   <div className={ds.cardContent}>
//                     <div className="flex items-center justify-between">
//                       <div className={ds.cardPatientName}>{a.patient}</div>
//                       <span className="text-[14px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-800">
//                         Token # {a.token}
//                       </span>
//                     </div>
//                     <div className={ds.cardPatientInfo}>
//                       {a.age} yrs · {a.gender}
//                     </div>
//                     <div className={ds.cardDoctorInfo}>
//                       <span className={ds.cardDoctorName}>{a.doctorName}</span>
//                     </div>
//                     <div className={ds.cardSpeciality}>{a.speciality}</div>

//                     {/* Phone Number Field */}
//                     <div className={ds.cardPhoneContainer}>
//                       <Phone className={ds.cardPhoneIcon} />
//                       <span>{a.mobile || "N/A"}</span>
//                     </div>

//                     {/* ADDED: Patient Email Field right below phone number */}
//                     {a.patientEmail && (
//                       <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
//                         <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
//                         <span className="truncate">{a.patientEmail}</span>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className={ds.dateTimeContainer}>
//                   <div className={ds.dateText}>{formatDate(a.date)}</div>
//                   <div className={ds.timeText}>{formatTimeAMPM(a.time)}</div>
//                 </div>

//                 <div>
//                   <div className={ds.cardFooter}>
//                     <div className={ds.feeText}>₹{a.fee}</div>

//                     <div className={ds.statusContainer}>
//                       <StatusBadge status={a.status} />
//                       <StatusSelect
//                         appointment={a}
//                         onChange={(s) => updateStatus(a.id, s)}
//                       />
//                     </div>

//                     <div className="mt-2 w-full">
//                       <RescheduleButton
//                         appointment={a}
//                         onReschedule={(newDate, newTime) =>
//                           updateDateTime(a.id, newDate, newTime)
//                         }
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className={ds.showMoreContainer}>
//             <Link
//               to={
//                 doctorId
//                   ? `/doctor-admin/${doctorId}/appointments`
//                   : "/appointments"
//               }
//               className={ds.showMoreButton}
//             >
//               Show more
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatCard({
//   title,
//   value,
//   icon,
//   accentTop = ds.accentTopEmeraldLight,
//   accentBottom = ds.accentBottomEmerald,
// }) {
//   return (
//     <div className={ds.statCard}>
//       <div className={ds.statContent}>
//         <div className={ds.statTextContainer}>
//           <div className={ds.statTitle}>{title}</div>
//           <div className={ds.statValue}>{value}</div>
//         </div>

//         <div className={`${ds.statIconContainer} ${accentTop} ${accentBottom}`}>
//           <div className={ds.statIcon}>{icon}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatusBadge({ status }) {
//   const base = ds.statusBadgeBase;
//   if (status === "complete")
//     return (
//       <span className={`${base} ${ds.statusBadgeComplete}`}>Completed</span>
//     );
//   if (status === "cancelled")
//     return (
//       <span className={`${base} ${ds.statusBadgeCancelled}`}>Cancelled</span>
//     );
//   if (status === "confirmed")
//     return (
//       <span className={`${base} ${ds.statusBadgeConfirmed}`}>Confirmed</span>
//     );
//   if (status === "rescheduled")
//     return (
//       <span className={`${base} ${ds.statusBadgeRescheduled}`}>
//         Rescheduled
//       </span>
//     );
//   return <span className={`${base} ${ds.statusBadgePending}`}>Pending</span>;
// }

// function StatusSelect({ appointment, onChange }) {
//   const terminal =
//     appointment.status === "complete" || appointment.status === "cancelled";

//   if (appointment.status === "rescheduled") {
//     return (
//       <select
//         value={appointment.status}
//         onChange={(e) => onChange(e.target.value)}
//         className={`${ds.statusSelect} ${
//           terminal ? ds.statusSelectDisabled : ds.statusSelectEnabled
//         }`}
//         title="Change status (only Completed or Cancelled allowed after reschedule)"
//       >
//         <option value="rescheduled" disabled>
//           Rescheduled
//         </option>
//         <option value="complete">Completed</option>
//         <option value="cancelled">Cancelled</option>
//       </select>
//     );
//   }

//   const options = [
//     { value: "pending", label: "Pending" },
//     { value: "confirmed", label: "Confirmed" },
//     { value: "complete", label: "Completed" },
//     { value: "cancelled", label: "Cancelled" },
//   ];

//   return (
//     <select
//       value={appointment.status}
//       onChange={(e) => onChange(e.target.value)}
//       disabled={terminal}
//       className={`${ds.statusSelect} ${
//         terminal ? ds.statusSelectDisabled : ds.statusSelectEnabled
//       }`}
//       title={terminal ? "Status cannot be changed" : "Change status"}
//     >
//       {options.map((opt) => (
//         <option key={opt.value} value={opt.value} className="text-sm">
//           {opt.label}
//         </option>
//       ))}
//     </select>
//   );
// }

// function RescheduleButton({ appointment, onReschedule }) {
//   const terminal =
//     appointment.status === "complete" || appointment.status === "cancelled";
//   const [editing, setEditing] = useState(false);
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("09:00");
//   const minDate = React.useMemo(() => {
//     const d = new Date();
//     const y = d.getFullYear();
//     const m = String(d.getMonth() + 1).padStart(2, "0");
//     const day = String(d.getDate()).padStart(2, "0");
//     return `${y}-${m}-${day}`;
//   }, []);

//   React.useEffect(() => {
//     const apptRaw = appointment.date ? String(appointment.date) : "";
//     const apptDate = apptRaw.slice(0, 10);

//     setDate(apptDate && apptDate >= minDate ? apptDate : minDate);
//     setTime(appointment.time || "09:00");
//   }, [appointment.date, appointment.time, minDate]);

//   function save() {
//     if (!date || !time) return;
//     if (date < minDate) {
//       setDate(minDate);
//       return;
//     }
//     onReschedule(date, time);
//     setEditing(false);
//   }

//   function cancel() {
//     const apptRaw = appointment.date ? String(appointment.date) : "";
//     const apptDate = apptRaw.slice(0, 10);
//     setDate(apptDate && apptDate >= minDate ? apptDate : minDate);
//     setTime(appointment.time || "09:00");
//     setEditing(false);
//   }

//   return (
//     <div className="w-full">
//       {!editing ? (
//         <div className="flex justify-end">
//           <button
//             onClick={() => setEditing(true)}
//             disabled={terminal}
//             title={
//               terminal ? "Cannot reschedule completed/cancelled" : "Reschedule"
//             }
//             className={`${ds.rescheduleButton} ${
//               terminal
//                 ? ds.rescheduleButtonDisabled
//                 : ds.rescheduleButtonEnabled
//             }`}
//           >
//             Reschedule
//           </button>
//         </div>
//       ) : (
//         <div className={ds.rescheduleForm}>
//           <input
//             type="date"
//             value={date}
//             min={minDate}
//             onChange={(e) => setDate(e.target.value)}
//             className={ds.rescheduleDateInput}
//           />
//           <input
//             type="time"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             className={ds.rescheduleTimeInput}
//           />
//           <div className={ds.rescheduleButtons}>
//             <button onClick={save} className={ds.saveButton}>
//               Save
//             </button>
//             <button onClick={cancel} className={ds.cancelButton}>
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
