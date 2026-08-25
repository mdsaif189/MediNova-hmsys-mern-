import React, { useEffect, useMemo, useState } from "react";
import { serviceAppointmentsStyles as sa } from "../assets/dummyStyles";
import {
  Image as ImageIcon,
  ChevronDown,
  Search,
  SearchIcon,
  XIcon,
  CloudDownload,
  Loader,
  XCircle,
  CheckCircle,
  User,
  Phone,
  BadgeIndianRupee,
  Calendar,
  Clock,
  AlertTriangle,
} from "lucide-react";

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

// HELPER FUNCTIONS

function formatTwo(n) {
  return String(n).padStart(2, "0");
}
function formatDateNice(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function parseTimeToParts(timeStr) {
  if (!timeStr) return { hour: 12, minute: 0, ampm: "AM" };
  const m = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (m) {
    let hh = Number(m[1]);
    const mm = Number(m[2]);
    const ampm = m[3] ? m[3].toUpperCase() : null;
    if (!ampm) {
      const hour12 = hh % 12 === 0 ? 12 : hh % 12;
      return { hour: hour12, minute: mm, ampm: hh >= 12 ? "PM" : "AM" };
    }
    return { hour: hh, minute: mm, ampm };
  }
  return { hour: 12, minute: 0, ampm: "AM" };
}

function timePartsTo12HourString(hh24, mm) {
  let ampm = hh24 >= 12 ? "PM" : "AM";
  let hour = hh24 % 12 === 0 ? 12 : hh24 % 12;
  return `${formatTwo(hour)}:${formatTwo(mm)} ${ampm}`;
}

function timePartsToInputValue(a) {
  const hour = Number(a.hour || 0);
  const minute = Number(a.minute || 0);
  let hh24 = hour % 12;
  if ((a.ampm || "AM").toUpperCase() === "PM") hh24 += 12;
  if (a.ampm === "AM" && hour === 12) hh24 = 0;
  if (a.ampm === "PM" && hour === 12) hh24 = 12;
  return `${formatTwo(hh24)}:${formatTwo(minute)}`;
}

function formatTimeDisplay(a) {
  return `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`;
}

function StatusBadge({ status }) {
  const classes = sa.statusBadge(status);
  return (
    <span className={classes}>
      {status === "Confirmed" && <CheckCircle className="h-4 w-4" />}
      {status === "Canceled" && <XCircle className="h-4 w-4" />}
      {status}
    </span>
  );
}

function Toast({ toasts, removeToast }) {
  return (
    <div className={sa.toastContainer}>
      {toasts.map((t) => (
        <div key={t.id} className={sa.toast}>
          <div className={sa.toastContent}>
            <div className="mt-0.5">
              <Loader className={sa.toastSpinner} />
            </div>
            <div className={sa.toastText}>
              <div className={sa.toastTitle}>{t.title}</div>
              <div className={sa.toastMessage}>{t.message}</div>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className={sa.toastCloseButton}
              aria-label="close toast"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusSelect({ appointment, onChange, disabled }) {
  const terminal =
    appointment.status === "Completed" || appointment.status === "Canceled";

  const options = [
    { value: "Pending", label: "Pending" },
    { value: "Confirmed", label: "Confirmed" },
    { value: "Completed", label: "Completed" },
    { value: "Canceled", label: "Canceled" },
  ];

  return (
    <select
      value={appointment.status}
      onChange={(e) => onChange(e.target.value)}
      disabled={terminal || disabled}
      className={sa.statusSelect(terminal)}
      title={terminal ? "Status cannot be changed" : "Change status"}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function isDateBefore(aDateStr, bDateStr) {
  try {
    const a = new Date(`${aDateStr}T00:00:00`);
    const b = new Date(`${bDateStr}T00:00:00`);
    return a.getTime() < b.getTime();
  } catch {
    return false;
  }
}

function RescheduleButton({ appointment, onReschedule, disabled }) {
  const terminal =
    appointment.status === "Completed" || appointment.status === "Canceled";
  const [editing, setEditing] = useState(false);
  const todayISO = getTodayISO();
  const [date, setDate] = useState(appointment.date || todayISO);
  const [time, setTime] = useState(timePartsToInputValue(appointment));

  useEffect(() => {
    const baseDate = appointment.date || "";
    const initialDate =
      baseDate && !isDateBefore(baseDate, todayISO) ? baseDate : todayISO;
    setDate(initialDate);
    setTime(timePartsToInputValue(appointment));
  }, [
    appointment.date,
    appointment.hour,
    appointment.minute,
    appointment.ampm,
    todayISO,
  ]);

  function save() {
    if (!date || !time) return;
    if (isDateBefore(date, getTodayISO())) {
      alert("Please choose today or a future date for rescheduling.");
      return;
    }
    onReschedule(date, time);
    setEditing(false);
  }
  function cancel() {
    const baseDate = appointment.date || "";
    const restoreDate =
      baseDate && !isDateBefore(baseDate, getTodayISO())
        ? baseDate
        : getTodayISO();
    setDate(restoreDate);
    setTime(timePartsToInputValue(appointment));
    setEditing(false);
  }

  return (
    <div className="w-full">
      {!editing ? (
        <div className="flex justify-end">
          <button
            onClick={() => setEditing(true)}
            disabled={terminal || disabled}
            title={
              terminal ? "Cannot reschedule completed/canceled" : "Reschedule"
            }
            className={sa.rescheduleButton(terminal)}
          >
            Reschedule
          </button>
        </div>
      ) : (
        <div className={sa.rescheduleEditContainer}>
          <input
            type="date"
            value={date}
            min={getTodayISO()}
            onChange={(e) => setDate(e.target.value)}
            className={sa.rescheduleDateInput}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={sa.rescheduleTimeInput}
          />
          <div className={sa.rescheduleActions}>
            <button onClick={save} className={sa.rescheduleSaveButton}>
              Save
            </button>
            <button onClick={cancel} className={sa.rescheduleCancelButton}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ServiceAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [debugRawData, setDebugRawData] = useState(null); // Deep analysis container

  // Search & debounce
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 220);
    return () => clearTimeout(t);
  }, [search]);

  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  function pushToast(title, message) {
    const toastId = Date.now() + Math.random();
    setToasts((t) => [...t, { id: toastId, title, message }]);
  }
  function removeToast(id) {
    setToasts((t) => t.filter((x) => x.id !== id));
  }

  async function fetchAppointments() {
    setLoading(true);
    setError(null);
    setDebugRawData(null);
    try {
      const url = `${API_BASE}/api/service-appointments?limit=500`;
      console.log(`[Diagnostic] Requesting API: ${url}`);

      const res = await fetch(url).catch((netErr) => {
        throw new Error(
          `Network Connection Refused. Please check if your Node/Express server is running on port 4000. Details: ${netErr.message}`,
        );
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body?.message ||
            `Failed to fetch appointments (Server HTTP Status: ${res.status})`,
        );
      }

      const body = await res.json();
      console.log("[Diagnostic] Live API Payload Sourced:", body);
      setDebugRawData(body);

      // Deep object scan fallback logic:
      let list = [];
      if (Array.isArray(body)) {
        list = body;
      } else if (body && typeof body === "object") {
        if (Array.isArray(body.appointments)) list = body.appointments;
        else if (Array.isArray(body.items)) list = body.items;
        else if (Array.isArray(body.data)) list = body.data;
        else if (Array.isArray(body.result)) list = body.result;
        else if (Array.isArray(body.results)) list = body.results;
        else {
          // Automatic structural finder loop
          const objectKeys = Object.keys(body);
          for (let key of objectKeys) {
            if (Array.isArray(body[key])) {
              list = body[key];
              console.log(
                `[Diagnostic Auto-Match] Found data array within key: "${key}"`,
              );
              break;
            }
          }
        }
      }

      const normalized = (Array.isArray(list) ? list : [])
        .map((a) => {
          if (!a) return null;
          const timeStr =
            a.time ||
            (a.slot && a.slot.time) ||
            (a.hour !== undefined && a.minute !== undefined
              ? `${formatTwo(a.hour || 12)}:${formatTwo(a.minute ?? 0)} ${
                  a.ampm || "AM"
                }`
              : a.rescheduledTo?.time || "");
          const parsed = parseTimeToParts(timeStr);

          let finalServiceName = "No Service Specified";
          let finalFees = 0;

          if (a.service && typeof a.service === "object") {
            finalServiceName =
              a.service.name || a.service.title || finalServiceName;
            finalFees =
              a.service.fees || a.service.price || a.service.cost || 0;
          } else {
            finalServiceName = a.serviceName || a.service || finalServiceName;
            finalFees = a.fees ?? a.fee ?? a.payment?.amount ?? 0;
          }

          return {
            id: a._id || a.id || Math.random(),
            patientName:
              a.patientName ||
              a.name ||
              (a.raw && a.raw.patientName) ||
              "Unknown",
            gender: a.gender || (a.raw && a.raw.gender) || "",
            mobile: a.mobile || a.phone || "",
            age: a.age || a.raw?.age || "",
            serviceName: finalServiceName,
            fees: finalFees,
            date:
              a.date || (a.slot && a.slot.date) || a.rescheduledTo?.date || "",
            hour: parsed.hour,
            minute: parsed.minute,
            ampm: parsed.ampm,
            status: a.status || (a.payment && a.payment.status) || "Pending",
            raw: a,
          };
        })
        .filter(Boolean);

      setAppointments(normalized);
      if (normalized.length === 0) {
        console.warn(
          "[Diagnostic] Data mapping complete but list contains 0 parsed records.",
        );
      }
    } catch (err) {
      console.error("fetchAppointments Error Context:", err);
      setError(err.message || "Failed to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) =>
      setTimeout(() => {
        setToasts((s) => s.filter((x) => x.id !== t.id));
      }, 3000),
    );
    return () => timers.forEach((t) => clearTimeout(t));
  }, [toasts]);

  function extractUpdated(body) {
    return body?.data || body?.appointment || body || {};
  }

  async function changeStatusRemote(id, newStatus) {
    const old = appointments.find((a) => a.id === id);
    if (!old) return;
    if (old.status === "Completed" || old.status === "Canceled") {
      pushToast(
        "Cannot change status",
        `Appointment #${id} is already ${old.status}.`,
      );
      return;
    }

    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)),
    );
    pushToast("Updating status", `Appointment #${id} → ${newStatus}`);

    try {
      const res = await fetch(`${API_BASE}/api/service-appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body?.message || `Status update failed (${res.status})`,
        );
      }
      const body = await res.json();
      const updated = extractUpdated(body);

      setAppointments((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                status: updated.status || newStatus,
                date: updated.date || updated.rescheduledTo?.date || a.date,
                hour: parseTimeToParts(
                  updated.time ||
                    updated.rescheduledTo?.time ||
                    a.raw?.time ||
                    `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
                ).hour,
                minute: parseTimeToParts(
                  updated.time ||
                    updated.rescheduledTo?.time ||
                    a.raw?.time ||
                    `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
                ).minute,
                ampm: parseTimeToParts(
                  updated.time ||
                    updated.rescheduledTo?.time ||
                    a.raw?.time ||
                    `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
                ).ampm,
                raw: updated || a.raw,
              }
            : a,
        ),
      );
      pushToast("Status updated", `Appointment #${id} is now ${newStatus}`);
    } catch (err) {
      console.error("changeStatusRemote:", err);
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: old.status } : a)),
      );
      pushToast("Update failed", err.message || "Failed to update status");
    }
  }

  async function rescheduleRemote(id, dateStr, time24) {
    const appt = appointments.find((a) => a.id === id);
    if (!appt) return;
    const [hh, mm] = time24.split(":").map(Number);
    const hour12 = hh % 12 === 0 ? 12 : hh % 12;
    const ampm = hh >= 12 ? "PM" : "AM";
    const timeStr = `${formatTwo(hour12)}:${formatTwo(mm)} ${ampm}`;

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              date: dateStr,
              hour: hour12,
              minute: mm,
              ampm,
              status: "Rescheduled",
            }
          : a,
      ),
    );

    pushToast(
      "Rescheduling",
      `Appointment #${id} → ${formatDateNice(dateStr)} ${timeStr}`,
    );

    try {
      const res = await fetch(`${API_BASE}/api/service-appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rescheduledTo: { date: dateStr, time: timeStr },
          status: "Rescheduled",
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || `Reschedule failed (${res.status})`);
      }
      const body = await res.json();
      const updated = extractUpdated(body);

      const finalDate =
        updated.date || updated.rescheduledTo?.date || dateStr || appt.date;
      const finalTimeStr =
        updated.time ||
        updated.rescheduledTo?.time ||
        timeStr ||
        `${formatTwo(appt.hour)}:${formatTwo(appt.minute)} ${appt.ampm}`;

      const parsed = parseTimeToParts(finalTimeStr);

      setAppointments((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                date: finalDate,
                hour: parsed.hour,
                minute: parsed.minute,
                ampm: parsed.ampm,
                status: updated.status || "Rescheduled",
                raw: updated || a.raw,
              }
            : a,
        ),
      );
      pushToast(
        "Rescheduled",
        `Appointment #${id} moved to ${formatDateNice(
          finalDate,
        )} ${finalTimeStr}`,
      );
    } catch (err) {
      console.error("rescheduleRemote:", err);
      pushToast(
        "Reschedule failed",
        err.message || "Failed to reschedule — reloading",
      );
      await fetchAppointments();
    }
  }

  async function cancelRemote(id) {
    const appt = appointments.find((a) => a.id === id);
    if (!appt) return;
    if (appt.status === "Canceled") return;
    if (
      !window.confirm(
        `Mark appointment for ${appt.patientName} on ${formatDateNice(
          appt.date,
        )} as CANCELED?`,
      )
    )
      return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Canceled" } : a)),
    );
    pushToast("Canceling", `Appointment #${id} is being canceled`);

    try {
      const res = await fetch(
        `${API_BASE}/api/service-appointments/${id}/cancel`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        },
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || `Cancel failed (${res.status})`);
      }
      const body = await res.json();
      const updated = extractUpdated(body);
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                status: updated.status || "Canceled",
                raw: updated || a.raw,
              }
            : a,
        ),
      );
      pushToast("Canceled", `Appointment #${id} canceled`);
    } catch (err) {
      console.error("cancelRemote:", err);
      pushToast("Cancel failed", err.message || "Failed to cancel — reloading");
      await fetchAppointments();
    }
  }

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return appointments
      .filter((a) =>
        q
          ? (a.patientName || "").toLowerCase().includes(q) ||
            (a.serviceName || "").toLowerCase().includes(q)
          : true,
      )
      .filter((a) => (statusFilter ? a.status === statusFilter : true));
  }, [appointments, debouncedSearch, statusFilter]);

  function getTimestamp(a) {
    try {
      const [y, m, d] = (a.date || "1970-01-01").split("-").map(Number);
      let hour = Number(a.hour) || 0;
      if ((a.ampm || "AM") === "PM" && hour !== 12) hour += 12;
      if ((a.ampm || "AM") === "AM" && hour === 12) hour = 0;
      const minute = Number(a.minute) || 0;
      return new Date(y, (m || 1) - 1, d || 1, hour, minute).getTime();
    } catch {
      return 0;
    }
  }
  const displayList = useMemo(() => {
    const copy = filtered.slice();
    copy.sort((x, y) => getTimestamp(y) - getTimestamp(x));
    return copy;
  }, [filtered]);

  return (
    <div className={sa.container}>
      <header className={sa.headerContainer}>
        <div className={sa.headerTitleContainer}>
          <h1 className={sa.headerTitle}>Appointments </h1>
          <p className={sa.headerSubtitle}>
            Manage Patient bookings - quick search & status controls
          </p>
        </div>

        <div className={sa.searchContainer}>
          <div className={sa.searchInputWrapper}>
            <label className={sa.searchLabel}>
              <span className="sr-only">Search Appointments</span>
              <div className="flex items-center gap-2 relative w-full">
                <div className={sa.searchIconContainer}>
                  <SearchIcon className={sa.searchIcon} />
                </div>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="search by patient or service..."
                  className={sa.searchInput}
                />
                {search ? (
                  <button
                    className={sa.clearSearchButton}
                    onClick={() => setSearch("")}
                  >
                    <XIcon className={sa.clearSearchIcon} />
                  </button>
                ) : null}
              </div>
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={sa.statusFilterSelect}
              title="Filter by status"
            >
              <option value="">All</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Rescheduled">Rescheduled</option>
              <option value="Completed">Completed</option>
              <option value="Canceled">Canceled</option>
            </select>
          </div>

          <div className={sa.searchInfo}>
            <div>
              {displayList.length} result{displayList.length !== 1 ? "s" : ""}
            </div>

            <div>
              <button className={sa.refreshButton} onClick={fetchAppointments}>
                <CloudDownload size={19} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* EMERGENCY ON-SCREEN VISUAL DEBUGOUT DIAGNOSTIC */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <span>API Server Connection Diagnostic Alert</span>
          </div>
          <p className="text-sm opacity-90">{error}</p>
          <div className="text-xs bg-red-100 p-2 rounded font-mono mt-1 text-red-900">
            Target Host Endpoint: {API_BASE}/api/service-appointments
          </div>
        </div>
      )}

      {/* If connection passes, but the structural array parsed has 0 items, reveal structural debug view */}
      {!loading && !error && appointments.length === 0 && debugRawData && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg shadow-sm">
          <div className="flex items-center gap-2 font-semibold text-amber-800 mb-1">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <span>Structural Payload Mismatch Alert</span>
          </div>
          <p className="text-sm">
            Connected to API base successfully, but no matching database arrays
            were mapped into the layout pipeline.
          </p>
          <div className="text-xs bg-amber-100/70 p-3 rounded font-mono mt-2 overflow-x-auto max-h-40">
            <strong>Server Payload Object Keys received:</strong>{" "}
            {JSON.stringify(Object.keys(debugRawData))}
            <br />
            <strong>Full raw payload content:</strong>{" "}
            {JSON.stringify(debugRawData).substring(0, 300)}...
          </div>
        </div>
      )}

      {loading ? (
        <div className={sa.loadingContainer}>
          <Loader className="animate-spin" />{" "}
          <span className="text-zinc-500">Loading Appointments...</span>
        </div>
      ) : (
        <div className={sa.gridContainer}>
          {displayList.length === 0 ? (
            <div className={sa.noResultsContainer}>
              <div className={sa.noResultsIcon}>
                <SearchIcon />
              </div>
              <div className={sa.noResultsText}>
                No appointments match your search
              </div>

              <div className={sa.noResultsSubtext}>
                Try diffrent patient name or service
              </div>
            </div>
          ) : (
            displayList.map((a) => {
              const isLocked =
                a.status === "Completed" || a.status === "Canceled";
              return (
                <article key={a.id} className={sa.article}>
                  <div className={sa.cardInner}>
                    <div>
                      <div className={sa.cardHeader}>
                        <div className={sa.patientInfoContainer}>
                          <div className={sa.patientAvatar}>
                            <User className={sa.patientAvatarIcon} />
                          </div>
                          <div>
                            <div className={sa.patientName}>
                              {a.patientName}
                            </div>
                            <div className={sa.patientDetails}>
                              {a.gender} • {a.age} yrs
                            </div>
                          </div>
                        </div>

                        <div className={sa.statusContainer}>
                          <StatusBadge status={a.status} />
                          <div className="mt-1">
                            <StatusSelect
                              appointment={a}
                              onChange={(s) => changeStatusRemote(a.id, s)}
                              disabled={false}
                            />
                          </div>
                        </div>
                      </div>

                      <div className={sa.detailsContainer}>
                        <div className={sa.detailItem}>
                          <Phone className={sa.detailIcon} />
                          <span className={sa.detailText}>{a.mobile}</span>
                        </div>

                        <div className={sa.detailItem}>
                          <BadgeIndianRupee className={sa.detailIcon} />
                          <span className={sa.feesText}>Fees: ₹{a.fees}</span>
                        </div>

                        <div className={sa.detailItem}>
                          <Calendar className={sa.detailIcon} />
                          <span className={sa.detailText}>
                            Date: {formatDateNice(a.date)}
                          </span>
                        </div>

                        <div className={sa.detailItem}>
                          <Clock className={sa.detailIcon} />
                          <span className={sa.detailText}>
                            Time: {formatTimeDisplay(a)}
                          </span>
                        </div>

                        <div className={sa.serviceText}>
                          Service:{" "}
                          <span className={sa.serviceName}>
                            {a.serviceName}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={sa.actionsContainer}>
                      <div className={sa.actionsInnerContainer}>
                        <div className="flex-1">
                          <RescheduleButton
                            appointment={a}
                            onReschedule={(d, t) =>
                              rescheduleRemote(a.id, d, t)
                            }
                            disabled={false}
                          />
                        </div>

                        <div className="ml-3">
                          <button
                            onClick={() => cancelRemote(a.id)}
                            disabled={isLocked}
                            className={sa.cancelButton(isLocked)}
                            title={
                              isLocked ? "Cannot cancel" : "Cancel appointment"
                            }
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Toast */}
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className={sa.legendContainer}>
        <div className={sa.legendItem}>
          <div className={`${sa.legendDot} bg-amber-500`} />
          <span>Pending</span>
        </div>

        <div className={sa.legendItem}>
          <div className={`${sa.legendDot} bg-emerald-500`} />
          <span>Confirmed</span>
        </div>

        <div className={sa.legendItem}>
          <div className={`${sa.legendDot} bg-rose-600`} />
          <span>canceled</span>
        </div>

        <div className={sa.legendItem}>
          <div className={`${sa.legendDot} bg-sky-500`} />
          <span>Completed</span>
        </div>

        <div className={sa.legendItem}>
          <div className={`${sa.legendDot} bg-fuchsia-500`} />
          <span>Rescheduled</span>
        </div>
      </div>

      <style>{sa.animatedBorderStyle}</style>
    </div>
  );
}

// import React, { useEffect, useMemo, useState } from "react";
// import { serviceAppointmentsStyles as sa } from "../assets/dummyStyles";
// import {
//   Image as ImageIcon,
//   ChevronDown,
//   Search,
//   SearchIcon,
//   XIcon,
//   CloudBackup,
//   Loader,
//   XCircle,
//   CheckCircle,
//   User,
//   Phone,
//   BadgeIndianRupee,
//   Calendar,
//   Clock,
// } from "lucide-react";

// const API_BASE = "http://localhost:4000";

// // HELPER FUNCTION

// function formatTwo(n) {
//   return String(n).padStart(2, "0");
// }
// function formatDateNice(dateStr) {
//   if (!dateStr) return "";
//   const d = new Date(`${dateStr}T00:00:00`);
//   return d.toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function parseTimeToParts(timeStr) {
//   if (!timeStr) return { hour: 12, minute: 0, ampm: "AM" };
//   const m = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
//   if (m) {
//     let hh = Number(m[1]);
//     const mm = Number(m[2]);
//     const ampm = m[3] ? m[3].toUpperCase() : null;
//     if (!ampm) {
//       const hour12 = hh % 12 === 0 ? 12 : hh % 12;
//       return { hour: hour12, minute: mm, ampm: hh >= 12 ? "PM" : "AM" };
//     }
//     return { hour: hh, minute: mm, ampm };
//   }
//   return { hour: 12, minute: 0, ampm: "AM" };
// }

// function timePartsTo12HourString(hh24, mm) {
//   let ampm = hh24 >= 12 ? "PM" : "AM";
//   let hour = hh24 % 12 === 0 ? 12 : hh24 % 12;
//   return `${formatTwo(hour)}:${formatTwo(mm)} ${ampm}`;
// }

// function timePartsToInputValue(a) {
//   const hour = Number(a.hour || 0);
//   const minute = Number(a.minute || 0);
//   let hh24 = hour % 12;
//   if ((a.ampm || "AM").toUpperCase() === "PM") hh24 += 12;
//   if (a.ampm === "AM" && hour === 12) hh24 = 0;
//   if (a.ampm === "PM" && hour === 12) hh24 = 12;
//   return `${formatTwo(hh24)}:${formatTwo(minute)}`;
// }

// function formatTimeDisplay(a) {
//   return `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`;
// }

// function StatusBadge({ status }) {
//   const classes = serviceAppointmentsStyles.statusBadge(status);
//   return (
//     <span className={classes}>
//       {status === "Confirmed" && <CheckCircle className="h-4 w-4" />}
//       {status === "Canceled" && <XCircle className="h-4 w-4" />}
//       {status}
//     </span>
//   );
// }

// function Toast({ toasts, removeToast }) {
//   return (
//     <div className={sa.toastContainer}>
//       {toasts.map((t) => (
//         <div key={t.id} className={sa.toast}>
//           <div className={sa.toastContent}>
//             <div className="mt-0.5">
//               <Loader className={sa.toastSpinner} />
//             </div>
//             <div className={sa.toastText}>
//               <div className={sa.toastTitle}>{t.title}</div>
//               <div className={sa.toastMessage}>{t.message}</div>
//             </div>
//             <button
//               onClick={() => removeToast(t.id)}
//               className={sa.toastCloseButton}
//               aria-label="close toast"
//             >
//               ✕
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function StatusSelect({ appointment, onChange, disabled }) {
//   const terminal =
//     appointment.status === "Completed" || appointment.status === "Canceled";

//   const options = [
//     { value: "Pending", label: "Pending" },
//     { value: "Confirmed", label: "Confirmed" },
//     { value: "Completed", label: "Completed" },
//     { value: "Canceled", label: "Canceled" },
//   ];

//   return (
//     <select
//       value={appointment.status}
//       onChange={(e) => onChange(e.target.value)}
//       disabled={terminal || disabled}
//       className={serviceAppointmentsStyles.statusSelect(terminal)}
//       title={terminal ? "Status cannot be changed" : "Change status"}
//     >
//       {options.map((opt) => (
//         <option key={opt.value} value={opt.value}>
//           {opt.label}
//         </option>
//       ))}
//     </select>
//   );
// }

// function getTodayISO() {
//   const d = new Date();
//   const y = d.getFullYear();
//   const m = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// }
// function isDateBefore(aDateStr, bDateStr) {
//   try {
//     const a = new Date(`${aDateStr}T00:00:00`);
//     const b = new Date(`${bDateStr}T00:00:00`);
//     return a.getTime() < b.getTime();
//   } catch {
//     return false;
//   }
// }

// function RescheduleButton({ appointment, onReschedule, disabled }) {
//   const terminal =
//     appointment.status === "Completed" || appointment.status === "Canceled";
//   const [editing, setEditing] = useState(false);
//   const todayISO = getTodayISO();
//   const [date, setDate] = useState(appointment.date || todayISO);
//   const [time, setTime] = useState(timePartsToInputValue(appointment));

//   useEffect(() => {
//     const baseDate = appointment.date || "";
//     const initialDate =
//       baseDate && !isDateBefore(baseDate, todayISO) ? baseDate : todayISO;
//     setDate(initialDate);
//     setTime(timePartsToInputValue(appointment));
//   }, [
//     appointment.date,
//     appointment.hour,
//     appointment.minute,
//     appointment.ampm,
//   ]);

//   function save() {
//     if (!date || !time) return;
//     if (isDateBefore(date, getTodayISO())) {
//       alert("Please choose today or a future date for rescheduling.");
//       return;
//     }
//     onReschedule(date, time);
//     setEditing(false);
//   }
//   function cancel() {
//     const baseDate = appointment.date || "";
//     const restoreDate =
//       baseDate && !isDateBefore(baseDate, getTodayISO())
//         ? baseDate
//         : getTodayISO();
//     setDate(restoreDate);
//     setTime(timePartsToInputValue(appointment));
//     setEditing(false);
//   }

//   return (
//     <div className="w-full">
//       {!editing ? (
//         <div className="flex justify-end">
//           <button
//             onClick={() => setEditing(true)}
//             disabled={terminal || disabled}
//             title={
//               terminal ? "Cannot reschedule completed/canceled" : "Reschedule"
//             }
//             className={serviceAppointmentsStyles.rescheduleButton(terminal)}
//           >
//             Reschedule
//           </button>
//         </div>
//       ) : (
//         <div className={serviceAppointmentsStyles.rescheduleEditContainer}>
//           <input
//             type="date"
//             value={date}
//             min={getTodayISO()}
//             onChange={(e) => setDate(e.target.value)}
//             className={serviceAppointmentsStyles.rescheduleDateInput}
//           />
//           <input
//             type="time"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             className={serviceAppointmentsStyles.rescheduleTimeInput}
//           />
//           <div className={serviceAppointmentsStyles.rescheduleActions}>
//             <button
//               onClick={save}
//               className={serviceAppointmentsStyles.rescheduleSaveButton}
//             >
//               Save
//             </button>
//             <button
//               onClick={cancel}
//               className={serviceAppointmentsStyles.rescheduleCancelButton}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function ServiceAppointmentsPage() {
//   const [appointments, setAppointments] = useState([]);
//   const [toasts, setToasts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Search & debounce
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   useEffect(() => {
//     const t = setTimeout(() => setDebouncedSearch(search.trim()), 220);
//     return () => clearTimeout(t);
//   }, [search]);

//   const [statusFilter, setStatusFilter] = useState("");

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   function pushToast(title, message) {
//     const toastId = Date.now() + Math.random();
//     setToasts((t) => [...t, { id: toastId, title, message }]);
//   }
//   function removeToast(id) {
//     setToasts((t) => t.filter((x) => x.id !== id));
//   }

//   async function fetchAppointments() {
//     setLoading(true);
//     setError(null);
//     try {
//       const url = `${API_BASE}/api/service-appointments?limit=500`;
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
//         : (body.appointments ??
//           body.items ??
//           body.data ??
//           body.appointments ??
//           []);

//       const normalized = (Array.isArray(list) ? list : [])
//         .map((a) => {
//           const timeStr =
//             a.time ||
//             (a.slot && a.slot.time) ||
//             (a.hour !== undefined && a.minute !== undefined)
//               ? `${formatTwo(a.hour || 12)}:${formatTwo(a.minute ?? 0)} ${
//                   a.ampm || "AM"
//                 }`
//               : a.rescheduledTo?.time ||
//                 (a.slot && a.slot.time) ||
//                 a.time ||
//                 "";
//           const parsed = parseTimeToParts(timeStr);
//           return {
//             id: a._id || a.id,
//             patientName:
//               a.patientName ||
//               a.name ||
//               (a.raw && a.raw.patientName) ||
//               "Unknown",
//             gender: a.gender || (a.raw && a.raw.gender) || "",
//             mobile: a.mobile || a.phone || "",
//             age: a.age || a.raw?.age || "",
//             serviceName:
//               a.serviceName ||
//               a.service ||
//               a.raw?.serviceName ||
//               (a.notes || "").slice(0, 40),
//             fees: a.fees ?? a.fee ?? a.payment?.amount ?? 0,
//             date:
//               a.date || (a.slot && a.slot.date) || a.rescheduledTo?.date || "",
//             hour: parsed.hour,
//             minute: parsed.minute,
//             ampm: parsed.ampm,
//             status: a.status || (a.payment && a.payment.status) || "Pending",
//             raw: a,
//           };
//         })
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
//     if (toasts.length === 0) return;
//     const timers = toasts.map((t) =>
//       setTimeout(() => {
//         setToasts((s) => s.filter((x) => x.id !== t.id));
//       }, 3000),
//     );
//     return () => timers.forEach((t) => clearTimeout(t));
//   }, [toasts]);

//   function extractUpdated(body) {
//     return body?.data || body?.appointment || body || {};
//   }

//   async function changeStatusRemote(id, newStatus) {
//     const old = appointments.find((a) => a.id === id);
//     if (!old) return;
//     if (old.status === "Completed" || old.status === "Canceled") {
//       pushToast(
//         "Cannot change status",
//         `Appointment #${id} is already ${old.status}.`,
//       );
//       return;
//     }

//     setAppointments((prev) =>
//       prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)),
//     );
//     pushToast("Updating status", `Appointment #${id} → ${newStatus}`);

//     try {
//       const res = await fetch(`${API_BASE}/api/service-appointments/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus }),
//       });
//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(
//           body?.message || `Status update failed (${res.status})`,
//         );
//       }
//       const body = await res.json();
//       const updated = extractUpdated(body);

//       setAppointments((prev) =>
//         prev.map((a) =>
//           a.id === id
//             ? {
//                 ...a,
//                 status: updated.status || newStatus,
//                 date: updated.date || updated.rescheduledTo?.date || a.date,
//                 hour: parseTimeToParts(
//                   updated.time ||
//                     updated.rescheduledTo?.time ||
//                     a.raw?.time ||
//                     `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
//                 ).hour,
//                 minute: parseTimeToParts(
//                   updated.time ||
//                     updated.rescheduledTo?.time ||
//                     a.raw?.time ||
//                     `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
//                 ).minute,
//                 ampm: parseTimeToParts(
//                   updated.time ||
//                     updated.rescheduledTo?.time ||
//                     a.raw?.time ||
//                     `${formatTwo(a.hour)}:${formatTwo(a.minute)} ${a.ampm}`,
//                 ).ampm,
//                 raw: updated || a.raw,
//               }
//             : a,
//         ),
//       );
//       pushToast("Status updated", `Appointment #${id} is now ${newStatus}`);
//     } catch (err) {
//       console.error("changeStatusRemote:", err);
//       setAppointments((prev) =>
//         prev.map((a) => (a.id === id ? { ...a, status: old.status } : a)),
//       );
//       pushToast("Update failed", err.message || "Failed to update status");
//     }
//   }

//   async function rescheduleRemote(id, dateStr, time24) {
//     const appt = appointments.find((a) => a.id === id);
//     if (!appt) return;
//     const [hh, mm] = time24.split(":").map(Number);
//     const hour12 = hh % 12 === 0 ? 12 : hh % 12;
//     const ampm = hh >= 12 ? "PM" : "AM";
//     const timeStr = `${formatTwo(hour12)}:${formatTwo(mm)} ${ampm}`;

//     setAppointments((prev) =>
//       prev.map((a) =>
//         a.id === id
//           ? {
//               ...a,
//               date: dateStr,
//               hour: hour12,
//               minute: mm,
//               ampm,
//               status: "Rescheduled",
//             }
//           : a,
//       ),
//     );

//     pushToast(
//       "Rescheduling",
//       `Appointment #${id} → ${formatDateNice(dateStr)} ${timeStr}`,
//     );

//     try {
//       const res = await fetch(`${API_BASE}/api/service-appointments/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           rescheduledTo: { date: dateStr, time: timeStr },
//           status: "Rescheduled",
//         }),
//       });
//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(body?.message || `Reschedule failed (${res.status})`);
//       }
//       const body = await res.json();
//       const updated = extractUpdated(body);

//       const finalDate =
//         updated.date || updated.rescheduledTo?.date || dateStr || appt.date;
//       const finalTimeStr =
//         updated.time ||
//         updated.rescheduledTo?.time ||
//         timeStr ||
//         `${formatTwo(appt.hour)}:${formatTwo(appt.minute)} ${appt.ampm}`;

//       const parsed = parseTimeToParts(finalTimeStr);

//       setAppointments((prev) =>
//         prev.map((a) =>
//           a.id === id
//             ? {
//                 ...a,
//                 date: finalDate,
//                 hour: parsed.hour,
//                 minute: parsed.minute,
//                 ampm: parsed.ampm,
//                 status: updated.status || "Rescheduled",
//                 raw: updated || a.raw,
//               }
//             : a,
//         ),
//       );
//       pushToast(
//         "Rescheduled",
//         `Appointment #${id} moved to ${formatDateNice(
//           finalDate,
//         )} ${finalTimeStr}`,
//       );
//     } catch (err) {
//       console.error("rescheduleRemote:", err);
//       pushToast(
//         "Reschedule failed",
//         err.message || "Failed to reschedule — reloading",
//       );
//       await fetchAppointments();
//     }
//   }

//   async function cancelRemote(id) {
//     const appt = appointments.find((a) => a.id === id);
//     if (!appt) return;
//     if (appt.status === "Canceled") return;
//     if (
//       !window.confirm(
//         `Mark appointment for ${appt.patientName} on ${formatDateNice(
//           appt.date,
//         )} as CANCELED?`,
//       )
//     )
//       return;

//     setAppointments((prev) =>
//       prev.map((a) => (a.id === id ? { ...a, status: "Canceled" } : a)),
//     );
//     pushToast("Canceling", `Appointment #${id} is being canceled`);

//     try {
//       const res = await fetch(
//         `${API_BASE}/api/service-appointments/${id}/cancel`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//         },
//       );
//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(body?.message || `Cancel failed (${res.status})`);
//       }
//       const body = await res.json();
//       const updated = extractUpdated(body);
//       setAppointments((prev) =>
//         prev.map((a) =>
//           a.id === id
//             ? {
//                 ...a,
//                 status: updated.status || "Canceled",
//                 raw: updated || a.raw,
//               }
//             : a,
//         ),
//       );
//       pushToast("Canceled", `Appointment #${id} canceled`);
//     } catch (err) {
//       console.error("cancelRemote:", err);
//       pushToast("Cancel failed", err.message || "Failed to cancel — reloading");
//       await fetchAppointments();
//     }
//   }

//   const filtered = useMemo(() => {
//     const q = debouncedSearch.toLowerCase();
//     return appointments
//       .filter((a) =>
//         q
//           ? (a.patientName || "").toLowerCase().includes(q) ||
//             (a.serviceName || "").toLowerCase().includes(q)
//           : true,
//       )
//       .filter((a) => (statusFilter ? a.status === statusFilter : true));
//   }, [appointments, debouncedSearch, statusFilter]);

//   function getTimestamp(a) {
//     try {
//       const [y, m, d] = (a.date || "1970-01-01").split("-").map(Number);
//       let hour = Number(a.hour) || 0;
//       if ((a.ampm || "AM") === "PM" && hour !== 12) hour += 12;
//       if ((a.ampm || "AM") === "AM" && hour === 12) hour = 0;
//       const minute = Number(a.minute) || 0;
//       return new Date(y, (m || 1) - 1, d || 1, hour, minute).getTime();
//     } catch {
//       return 0;
//     }
//   }
//   const displayList = useMemo(() => {
//     const copy = filtered.slice();
//     copy.sort((x, y) => getTimestamp(y) - getTimestamp(x));
//     return copy;
//   }, [filtered]);

//   return (
//     <div className={sa.container}>
//       <header className={sa.headerContainer}>
//         <div className={sa.headerTitleContainer}>
//           <h1 className={sa.headerTitle}>Appointments </h1>
//           <p className={sa.headerSubtitle}>
//             Manage Patient bookings - quick search & status controls
//           </p>
//         </div>

//         <div className={sa.searchContainer}>
//           <div className={sa.searchInputWrapper}>
//             <label className={sa.searchLabel}>
//               <span className="sr-only">Search Appointments</span>
//               <div className="flex items-center gap-2 relative w-full">
//                 <div className={sa.searchIconContainer}>
//                   <SearchIcon className={sa.searchIcon} />
//                 </div>

//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="search by patient or service..."
//                   className={sa.searchInput}
//                 />
//                 {search ? (
//                   <button
//                     className={sa.clearSearchButton}
//                     onClick={() => setSearch("")}
//                   >
//                     <XIcon className={sa.clearSearchIcon} />
//                   </button>
//                 ) : null}
//               </div>
//             </label>

//             <select
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className={sa.statusFilterSelect}
//               title="Filter by status"
//             >
//               <option value="">All</option>
//               <option value="Pending">Pending</option>
//               <option value="Confirmed">Confirmed</option>
//               <option value="Rescheduled">Rescheduled</option>
//               <option value="Completed">Completed</option>
//               <option value="Canceled">Canceled</option>
//             </select>
//           </div>

//           <div className={sa.searchInfo}>
//             <div>
//               {displayList.length} result{displayList.length !== 1 ? "s" : ""}
//             </div>

//             <div>
//               <button className={sa.refreshButton} onClick={fetchAppointments}>
//                 <CloudBackup size={19} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {loading ? (
//         <div className={sa.loadingContainer}>
//           <Loader className="animate-spin" />{" "}
//           <span className="text-zinc-500">Loading Appointments...</span>
//         </div>
//       ) : error ? (
//         <div className={sa.errorContainer}>{error}</div>
//       ) : (
//         // container for card start here

//         <div className={sa.gridContainer}>
//           {displayList.length === 0 ? (
//             <div className={sa.noResultsContainer}>
//               <div className={sa.noResultsIcon}>
//                 <SearchIcon />
//               </div>
//               <div className={sa.noResultsText}>
//                 No appointments match your search
//               </div>

//               <div className={sa.noResultsSubtext}>
//                 Try diffrent patient name or service
//               </div>
//             </div>
//           ) : (
//             displayList.map((a) => {
//               const isLocked =
//                 a.status === "Completed" || a.status === "Canceled";
//               return (
//                 <article key={a.id} className={sa.article}>
//                   <div className={sa.cardInner}>
//                     <div>
//                       <div className={sa.cardHeader}>
//                         <div className={sa.patientInfoContainer}>
//                           <div className={sa.patientAvatar}>
//                             <User className={sa.patientAvatarIcon} />
//                           </div>

//                           <div>
//                             <div className={sa.patientName}>
//                               {a.patientName}
//                             </div>
//                             <div className={sa.patientDetails}>
//                               {a.gender} • {a.age} yrs
//                             </div>
//                           </div>
//                         </div>

//                         <div className={sa.statusContainer}>
//                           <StatusBadge status={a.status} />
//                           <div className="mt-1">
//                             <StatusSelect
//                               appointment={a}
//                               onChange={(s) => changeStatusRemote(a.id, s)}
//                               disabled={false}
//                             />
//                           </div>
//                         </div>
//                       </div>

//                       <div className={sa.detailsContainer}>
//                         <div className={sa.detailItem}>
//                           <Phone className={sa.detailIcon} />
//                           <span className={sa.detailText}>{a.mobile}</span>
//                         </div>

//                         <div className={sa.detailItem}>
//                           <BadgeIndianRupee className={sa.detailIcon} />
//                           <span className={sa.feesText}>Fees: ₹{a.fees}</span>
//                         </div>

//                         <div className={sa.detailItem}>
//                           <Calendar className={sa.detailIcon} />
//                           <span className={sa.detailText}>
//                             Date: {formatDateNice(a.date)}
//                           </span>
//                         </div>

//                         <div className={sa.detailItem}>
//                           <Clock className={sa.detailIcon} />
//                           <span className={sa.detailText}>
//                             Time: {formatTimeDisplay(a)}
//                           </span>
//                         </div>

//                         <div className={sa.serviceText}>
//                           Service:{" "}
//                           <span className={sa.serviceName}>
//                             {a.serviceName}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className={sa.actionsContainer}>
//                       <div className={sa.actionsInnerContainer}>
//                         <div className="flex-1">
//                           <RescheduleButton
//                             appointment={a}
//                             onReschedule={(d, t) =>
//                               rescheduleRemote(a.id, d, t)
//                             }
//                             disabled={false}
//                           />
//                         </div>

//                         <div className="ml-3">
//                           <button
//                             onClick={() => cancelRemote(a.id)}
//                             disabled={isLocked}
//                             className={sa.cancelButton(isLocked)}
//                             title={
//                               isLocked ? "Cannot cancel" : "Cancel appointment"
//                             }
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </article>
//               );
//             })
//           )}
//         </div>
//       )}

//       {/* Toast */}

//       <Toast toasts={toasts} removeToast={removeToast} />
//       <div className={sa.legendContainer}>
//         <div className={sa.legendItem}>
//           <div className={`${sa.legendDot} bg-amber-500`} />
//           <span>Pending</span>
//         </div>

//         <div className={sa.legendItem}>
//           <div className={`${sa.legendDot} bg-emerald-500`} />
//           <span>Confirmed</span>
//         </div>

//         <div className={sa.legendItem}>
//           <div className={`${sa.legendDot} bg-rose-600`} />
//           <span>canceled</span>
//         </div>

//         <div className={sa.legendItem}>
//           <div className={`${sa.legendDot} bg-sky-500`} />
//           <span>Completed</span>
//         </div>

//         <div className={sa.legendItem}>
//           <div className={`${sa.legendDot} bg-fuchsia-500`} />
//           <span>Rescheduled</span>
//         </div>
//       </div>

//       <style>{sa.animatedBorderStyle}</style>
//     </div>
//   );
// }
