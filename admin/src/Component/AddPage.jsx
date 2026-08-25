import React, { useEffect, useRef, useState } from "react";
import { doctorDetailStyles as s } from "../assets/dummyStyles";
import {
  Calendar,
  CheckCircle,
  Eye,
  EyeOff,
  LoaderPinwheel,
  PlusIcon,
  Trash2Icon,
  User,
  User2,
  XCircle,
} from "lucide-react";

// HELPER FUNCTION

//  this func return output in minutes

function timeStringToMinutes(t) {
  if (!t) return 0;
  const date = new Date(`2026-01-01 ${t}`);
  return date.getHours() * 60 + date.getMinutes();
}

function formatDateISO(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  const dateObj = new Date(Number(y), Number(m) - 1, Number(d));
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const day = String(Number(d));
  const month = monthNames[dateObj.getMonth()] || "";
  return `${day} ${month} ${y}`;
}

// HELPER ENDS HERE

export default function AddPage() {
  const [doctorList, setDoctorList] = useState([]);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    imageFile: null,
    imagePreview: "",
    experience: "",
    qualifications: "",
    location: "",
    about: "",
    fee: "",
    success: "",
    patients: "",
    rating: "",
    schedule: {},
    availability: "Available",
    email: "",
    password: "",
  });

  const [slotDate, setSlotDate] = useState("");
  const [slotHour, setSlotHour] = useState("");
  const [slotMinute, setSlotMinute] = useState("00");
  const [slotAmpm, setSlotAmpm] = useState("AM");

  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // its compute today date into local time zone

  const [today] = useState(() => {
    const d = new Date();
    const tzOffset = d.getTimezoneOffset();
    const local = new Date(d.getTime() - tzOffset * 60000);
    return local.toISOString().split("T")[0];
  });

  // show react toast for 3 sec

  useEffect(() => {
    if (!toast.show) return;
    const t = setTimeout(() => setToast((s) => ({ ...s, show: false })), 3000);
    return () => clearTimeout(t);
  }, [toast.show]);

  const showToast = (type, message) => setToast({ show: true, type, message });

  function handleImage(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (form.imagePreview && form.imageFile) {
      try {
        URL.revokeObjectURL(form.imagePreview);
      } catch (err) {}
    }
    setForm((p) => ({
      ...p,
      imageFile: file,
      imagePreview: URL.createObjectURL(file),
    }));
  }

  function removeImage() {
    if (form.imagePreview && form.imageFile) {
      try {
        URL.revokeObjectURL(form.imagePreview);
      } catch (err) {}
    }
    setForm((p) => ({ ...p, imageFile: null, imagePreview: "" }));
    if (fileInputRef.current) {
      try {
        fileInputRef.current.value = "";
      } catch (err) {}
    }
  }

  function addSlotToForm() {
    if (!slotDate || !slotHour) {
      showToast("error", "Select date + time");
      return;
    }
    if (slotDate < today) {
      showToast("error", "Cannot add a slot in the past");
      return;
    }
    const time = `${slotHour}:${slotMinute} ${slotAmpm}`;

    if (slotDate === today) {
      const now = new Date();
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      const slotMinutes = timeStringToMinutes(time);
      if (slotMinutes <= nowMinutes) {
        showToast("error", "Cannot add a time that has already passed today");
        return;
      }
    }

    setForm((f) => {
      const sched = { ...f.schedule };
      if (!sched[slotDate]) sched[slotDate] = [];
      if (!sched[slotDate].includes(time)) sched[slotDate].push(time);

      sched[slotDate] = sched[slotDate].sort(
        (a, b) => timeStringToMinutes(a) - timeStringToMinutes(b),
      );
      return { ...f, schedule: sched };
    });

    setSlotHour("");
    setSlotMinute("00");
  }

  function removeSlot(date, time) {
    setForm((f) => {
      const sched = { ...f.schedule };
      sched[date] = sched[date].filter((t) => t !== time);
      if (!sched[date].length) delete sched[date];
      return { ...f, schedule: sched };
    });
  }

  function getFlatSlots(s) {
    const arr = [];
    Object.keys(s)
      .sort()
      .forEach((d) => {
        s[d].forEach((t) => arr.push({ date: d, time: t }));
      });
    return arr;
  }

  function validate(f) {
    const req = [
      "name",
      "specialization",
      "experience",
      "qualifications",
      "location",
      "about",
      "fee",
      "success",
      "patients",
      "rating",
      "email",
      "password",
    ];

    for (let k of req) if (!f[k]) return false;
    if (!f.imageFile) return false;
    if (!Object.keys(f.schedule).length) return false;
    return true;
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!validate(form)) {
      showToast("error", "Fill all fields + upload image + add slot");
      return;
    }
    const r = Number(form.rating);
    if (Number.isNaN(r) || r < 1 || r > 5) {
      showToast("error", "Rating must be a number between 1 and 5");
      return;
    }
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("specialization", form.specialization || "");
      fd.append("experience", form.experience || "");
      fd.append("qualifications", form.qualifications || "");
      fd.append("location", form.location || "");
      fd.append("about", form.about || "");
      fd.append("fee", form.fee === "" ? "0" : String(form.fee));
      fd.append("success", form.success || "");
      fd.append("patients", form.patients || "");
      fd.append("rating", form.rating === "" ? "0" : String(form.rating));
      fd.append("availability", form.availability || "Available");
      fd.append("email", form.email);
      fd.append("password", form.password);
      fd.append("schedule", JSON.stringify(form.schedule || {}));

      if (form.imageFile) fd.append("image", form.imageFile);

      const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api";

      const res = await fetch(`${API_BASE}/doctors`, {
        method: "POST",
        body: fd,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const msg = data?.message || `Server error (${res.status})`;
        showToast("error", msg);
        setLoading(false);
        return;
      }

      showToast("success", "Doctor Added Successfully!");

      if (data?.token) {
        try {
          localStorage.setItem("token", data.token);
        } catch (err) {}
      }

      const doctorFromServer = data?.data
        ? data.data
        : { id: Date.now(), ...form, imageUrl: form.imagePreview };

      setDoctorList((old) => [doctorFromServer, ...old]);

      // cleanup: revoke object URL if used
      if (form.imagePreview && form.imageFile) {
        try {
          URL.revokeObjectURL(form.imagePreview);
        } catch (err) {}
      }

      setForm({
        name: "",
        specialization: "",
        imageFile: null,
        imagePreview: "",
        experience: "",
        qualifications: "",
        location: "",
        about: "",
        fee: "",
        success: "",
        patients: "",
        rating: "",
        schedule: {},
        availability: "Available",
        email: "",
        password: "",
      });

      if (fileInputRef.current) {
        try {
          fileInputRef.current.value = "";
        } catch (err) {}
      }

      setSlotDate("");
      setSlotHour("");
      setSlotMinute("00");
      setShowPassword(false);
    } catch (err) {
      console.error("submit error:", err);
      showToast("error", "Network or server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={s.pageContainer}>
      <div className={s.maxWidthContainerLg + " " + s.headerContainer}>
        <div className={s.headerFlexContainer}>
          <div className={s.headerIconContainer}>
            <User2 className="text-zinc-800 font-extrabold" size={28} />
          </div>
          <h1 className= "text-3xl flex items-center m-0 p-0 sm:text-4xl mt-1 md:text-4xl font-bold bg-gradient-to-bl from-fuchsia-900 via-voilet-700 to-pink-500 bg-clip-text text-transparent mt-2 sm:mt-0">
            {"Add New Doctor".split("").map((char, i, arr) => (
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
          </h1>
        </div>
      </div>
      {/* form */}
      <div className={s.maxWidthContainer + " " + s.formContainer}>
        {/* FIX: Removed duplicate 'on' word before onSubmit */}
        <form onSubmit={handleAdd} className={s.formGrid}>
          <div className="md:col-span-2">
            <label className={s.label}>Upload profile image</label>
            <div className="flex flex-wrap items-center gap-4">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImage}
                className={s.fileInput}
              />

              {form.imagePreview && (
                <div className="relative group">
                  <img
                    src={form.imagePreview}
                    alt="Preview"
                    className={s.imagePreview}
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className={s.removeImageButton}
                  >
                    <XCircle size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
          <input
            className={s.inputBase}
            value={form.name}
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className={s.inputBase}
            value={form.specialization}
            placeholder="Specialization"
            onChange={(e) =>
              setForm({ ...form, specialization: e.target.value })
            }
          />

          <input
            className={s.inputBase}
            value={form.location}
            placeholder="Location"
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          <input
            className={s.inputBase}
            value={form.experience}
            placeholder="Experience"
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
          />

          <input
            className={s.inputBase}
            value={form.qualifications}
            placeholder="Qualification"
            onChange={(e) =>
              setForm({ ...form, qualifications: e.target.value })
            }
          />

          <input
            className={s.inputBase}
            value={form.fee}
            placeholder="Consultation Fee"
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
          />

          <input
            className={s.inputBase}
            placeholder="Rating (1.0 - 5.0)"
            type="number"
            min={1}
            max={5}
            step={0.1}
            value={form.rating}
            onChange={(e) => {
              const v = e.target.value;

              // allow clearing
              if (v === "") {
                setForm((p) => ({ ...p, rating: "" }));
                return;
              }

              const n = Number(v);
              if (Number.isNaN(n)) return;

              // clamp between 1 and 5
              const clamped = Math.max(1, Math.min(5, n));

              // keep only 1 decimal place
              const fixed = Math.round(clamped * 10) / 10;

              setForm((p) => ({ ...p, rating: fixed.toString() }));
            }}
            onBlur={() => {
              // force 1 decimal place on blur
              setForm((p) => {
                if (!p.rating) return p;
                const n = Number(p.rating);
                if (Number.isNaN(n)) return { ...p, rating: "" };

                const clamped = Math.max(1, Math.min(5, n));
                return { ...p, rating: clamped.toFixed(1) };
              });
            }}
          />

          <input
            className={s.inputBase}
            value={form.patients}
            placeholder="Patients"
            onChange={(e) => setForm({ ...form, patients: e.target.value })}
          />

          <input
            className={s.inputBase}
            value={form.success}
            placeholder="Success Rate"
            onChange={(e) => setForm({ ...form, success: e.target.value })}
          />

          <input
            className={s.inputBase}
            value={form.email}
            placeholder="Doctor Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <div className="relative">
            <input
              className={s.inputBase + " " + s.inputWithIcon}
              value={form.password}
              type={showPassword ? "text" : "password"}
              placeholder="Doctor Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={s.passwordToggleButton}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <select
            className={s.inputBase}
            value={form.availability}
            onChange={(e) => setForm({ ...form, availability: e.target.value })}
          >
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <textarea
            className={s.textareaBase}
            rows={3}
            placeholder="About Doctor"
            value={form.about}
            onChange={(e) => setForm({ ...form, about: e.target.value })}
          ></textarea>

          {/* SCHEDULE */}
          <div className={s.scheduleContainer + " md:col-span-2"}>
            <div className={s.scheduleHeader}>
              <Calendar className="text-fuchsia-600" />
              <p className={s.slotTitle}>Add Schedule Slots</p>
            </div>

            <div className={s.scheduleInputsContainer}>
              <input
                type="date"
                value={slotDate}
                min={today}
                onChange={(e) => setSlotDate(e.target.value)}
                className={s.scheduleDateInput}
              />

              <select
                value={slotHour}
                onChange={(e) => setSlotHour(e.target.value)}
                className={s.scheduleTimeSelect}
              >
                <option value="">Hour</option>
                {Array.from({ length: 12 }).map((_, i) => (
                  <option key={i} value={String(i + 1)}>
                    {i + 1}
                  </option>
                ))}
              </select>

              <select
                value={slotMinute}
                onChange={(e) => setSlotMinute(e.target.value)}
                className={s.scheduleTimeSelect}
              >
                {Array.from({ length: 60 }).map((_, i) => (
                  <option key={i} value={String(i).padStart(2, "0")}>
                    {String(i).padStart(2, "0")}
                  </option>
                ))}
              </select>

              <select
                value={slotAmpm}
                onChange={(e) => setSlotAmpm(e.target.value)}
                className={s.scheduleTimeSelect}
              >
                <option>AM</option>
                <option>PM</option>
              </select>

              <button
                type="button"
                onClick={addSlotToForm}
                className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-3  text-md font-bold cursor-pointer  hover:scale-105 
       duration-300 bg-linear-to-l from-fuchsia-600 to-fuchsia-300"
              >
                <span
                  className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
         transition-transform duration-800 ease-in-out z-0 "
                ></span>

                <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                  <PlusIcon size={18} /> Add Slot
                </span>
              </button>
            </div>

            <div className={s.slotsGrid}>
              {getFlatSlots(form.schedule).map(({ date, time }) => (
                <div
                  key={date + time}
                  className={s.slotItem + " " + s.cursorPointer}
                >
                  <span>
                    {formatDateISO(date)} — {time}
                  </span>
                  {/* FIX: Wrapped removeSlot call in an anonymous arrow function to prevent automatic execution on render */}
                  <button
                    type="button"
                    onClick={() => removeSlot(date, time)}
                    className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    aria-label={`Remove slot ${date} ${time}`}
                  >
                    <Trash2Icon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex justify-center mt-3">
            <button
              type="submit"
              disabled={loading}
              className={`focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-3 text-md font-bold cursor-pointer hover:scale-105 duration-300 bg-gradient-to-t from-fuchsia-600 to-fuchsia-300 transition-all ${
                loading ? s.submitButtonDisabled : s.submitButtonEnabled
              }`}
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150 transition-transform duration-800 ease-in-out z-0"></span>

              <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center group-hover:text-white z-10 transition-colors duration-500">
                {loading ? (
                  <LoaderPinwheel className="animate-spin" size={20} />
                ) : (
                  "Add Doctor To Team"
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
      {/* TOAST */}
      {toast.show && (
        <div
          className={
            s.toastContainer +
            " " +
            (toast.type === "success" ? s.toastSuccess : s.toastError)
          }
        >
          {toast.type === "success" ? (
            <CheckCircle size={22} />
          ) : (
            <XCircle size={22} />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* oveview of added doctor */}

      <div className={s.doctorListContainer}>
        {doctorList.length ? (
          <div className={s.doctorListGrid}>
            {doctorList.map((d) => (
              <div key={d.id || d._id} className={s.doctorCard}>
                <div className={s.doctorCardContent}>
                  <img
                    /* ✅ FIX: Added the image class name so it clamps to h-12 w-12 rounded-full */
                    className={s.doctorImage}
                    src={
                      d.imageUrl || d.imagePreview || "https://placehold.co/150"
                    }
                    alt={d.name}
                  />

                  <div>
                    <div className={s.doctorName}>{d.name}</div>
                    {/* ✅ FIX: Changed s.specialization to s.doctorSpecialization to match your CSS configuration object */}
                    <div className={s.doctorSpecialization}>
                      {d.specialization}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className={s.emptyState}>No Doctor Yet</p>
        )}
      </div>
    </div>
  );
}
