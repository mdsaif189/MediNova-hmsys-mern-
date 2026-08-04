import React, { useState } from "react";
import { contactPageStyles as cs } from "../assets/dummyStyles";
import { motion } from "framer-motion";
import {
  HeartPulseIcon,
  LucideTimer,
  MailCheck,
  MailIcon,
  MapPin,
  MessageCircleCode,
  PhoneCall,
  PhoneCallIcon,
  SendHorizonalIcon,
  StethoscopeIcon,
  Timer,
  TimerIcon,
  TimerReset,
  User,
} from "lucide-react";
import { p } from "motion/react-client";

const MotionHeartPulse = motion(HeartPulseIcon);

export default function ContactPage() {
  // Helper fuction

  const initial = {
    name: "",
    email: "",
    phone: "",
    department: "",
    service: "",
    message: "",
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const departments = [
    "General Physician",
    "Cardiology",
    "Orthopedics",
    "Dermatology",
    "Pediatrics",
    "Gynecology",
  ];

  const servicesMapping = {
    "General Physician": [
      "General Consultation",
      "Adult Checkup",
      "Vaccination",
      "Health Screening",
    ],
    Cardiology: [
      "ECG",
      "Echocardiography",
      "Stress Test",
      "Heart Consultation",
    ],
    Orthopedics: ["Fracture Care", "Joint Pain Consultation", "Physiotherapy"],
    Dermatology: ["Skin Consultation", "Allergy Test", "Acne Treatment"],
    Pediatrics: ["Child Checkup", "Vaccination (Child)", "Growth Monitoring"],
    Gynecology: ["Antenatal Care", "Pap Smear", "Ultrasound"],
  };

  const genericServices = [
    "General Consultation",
    "ECG",
    "Blood Test",
    "X-Ray",
    "Ultrasound",
    "Physiotherapy",
    "Vaccination",
  ];

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      e.phone = "Phone number must be exactly 10 digits";

    if (!form.department && !form.service) {
      e.department = "Please choose a department or service";
      e.service = "Please choose a department or service";
    }

    if (!form.message.trim()) e.message = "Please write a short message";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "department") {
      setForm((prev) => ({ ...prev, department: value, service: "" }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    setErrors((prev) => ({ ...prev, [name]: undefined }));

    if (name === "department" || name === "service") {
      setErrors((prev) => {
        const copy = { ...prev };
        if (
          (name === "department" && value) ||
          (name === "service" && value) ||
          form.department ||
          form.service
        ) {
          delete copy.department;
          delete copy.service;
        }
        return copy;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const text = `*Contact Request*\nName: ${form.name}\nEmail: ${
      form.email
    }\nPhone: ${form.phone}\nDepartment: ${
      form.department || "N/A"
    }\nService: ${form.service || "N/A"}\nMessage: ${form.message}`;

    const url = `https://wa.me/8795803224?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");

    setForm(initial);
    setErrors({});
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  const availableServices = form.department
    ? servicesMapping[form.department] || []
    : genericServices;

  return (
    <div className={cs.pageContainer}>
      <div className={cs.gridContainer}>
        <motion.div
          whileHover={{ scale: 1.01, y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 2 }}
          className={cs.formContainer}
        >
          {/* Header  */}

          <h2
            className={`${cs.formTitle} flex items-center justify-center gap-3`}
          >
            <div>
              {"Contact Our Clinic".split("").map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-tl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
          </h2>
          <p className={cs.formSubtitle}>
            Get in touch with our team. We'll follow up with you directly on
            WhatsApp
          </p>

          {/* Contact form  */}

          <form onSubmit={handleSubmit} className={cs.formSpace}>
            <div className={cs.formGrid}>
              <div>
                <label className={cs.label}>
                  <User size={18} className="text-fuchsia-800" /> Full Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className={cs.input}
                />

                {errors.name && <p className={cs.error}>{errors.name}</p>}
              </div>

              <div>
                <label className={cs.label}>
                  <MailIcon size={18} className="text-fuchsia-800" /> Email
                </label>

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Example@gmail.com"
                  className={cs.input}
                />

                {errors.email && <p className={cs.error}>{errors.email}</p>}
              </div>
            </div>
            {/* Phone + Department */}
            <div className={cs.formGrid}>
              <div>
                <label className={cs.label}>
                  <PhoneCall size={18} className="text-fuchsia-800" /> Phone
                </label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="1234567890"
                  className={cs.input}
                  maxLength="10"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className={cs.error}>{errors.phone}</p>}
              </div>

              <div>
                <label className={cs.label}>
                  <MapPin size={18} className="text-fuchsia-800" /> Department
                </label>
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className={cs.input}
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <p className={cs.error}>{errors.department}</p>
                )}
              </div>
            </div>

            {/* service */}

            <div>
              <label className={cs.label}>
                <StethoscopeIcon size={18} className="text-fuchsia-800" />{" "}
                Service
              </label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className={cs.input}
              >
                <option value="">
                  Select Service (or choose department above)
                </option>

                {availableServices.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && <p className={cs.error}>{errors.service}</p>}
            </div>

            {/* text area */}
            <div>
              <label className={cs.label}>
                <MessageCircleCode size={18} className="text-fuchsia-800" />
                Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Describe your concern here"
                rows={4}
                className={cs.textarea}
              />
              {errors.message && <p className={cs.error}>{errors.message}</p>}
            </div>

            <div className={cs.buttonContainer}>
              <button
                type="submit"
                className="focus:active:scale-75 relative group overflow-hidden rounded-full border-1 border-fuchsia-600 py-3 w-full  text-md font-bold cursor-pointer  hover:scale-105 
                                                                   duration-300 bg-linear-to-br from-fuchsia-700 to-fuchsia-400"
              >
                <span
                  className="absolute inset-0 rounded-full bg-linear-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                                                                     transition-transform duration-800 ease-in-out z-0 "
                ></span>

                <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                  <SendHorizonalIcon size={18} />
                  <span>Send via whatsApp</span>
                </span>
              </button>

              {sent && (
                <p className={cs.sentMessage}>
                  Opening WhatsApp & clearing form...
                </p>
              )}
            </div>
          </form>
        </motion.div>

        {/* Right container */}
        <div className={cs.infoContainer}>
          <div className={cs.infoCard}>
            <h3
              className={`${cs.infoTitle} flex items-center justify-start gap-2`}
            >
              <span>Visit Our Clinic</span>
              <StethoscopeIcon
                size={25}
                className="text-indigo-700 animate-pulse"
              />
            </h3>
            <p className={cs.infoText}>Civil Lines,Prayagraj, Uttar Pardesh</p>
            <p className={cs.infoItem}>
              <PhoneCallIcon size={18} className="text-fuchsia-700" />
              8795802334
            </p>
            <p className={cs.infoItem}>
              <MailCheck size={18} className="text-fuchsia-700" />
              Saifm8143@gmail.com
            </p>
          </div>

          {/* Map */}
          <iframe
            className={cs.map}
            src="https://maps.google.com/maps?width=650&height=400&hl=en&q=hospital%20prayagraj%20civil%20lines&t=&z=14&ie=UTF8&iwloc=B&output=embed"
            allowfullscreen
            title="Civil Lines Map"
            loading="lazy"
          ></iframe>

          {/* <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.460792853461!2d80.98709187529213!3d26.870382662861033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2ae3cea2421%3A0x6c0de12e8a77818f!2sGomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1731769000000!5m2!1sen!2sin"
            className={cs.map}
            title="Gomti Nagar Map"
            loading="lazy"
            allowFullScreen
          ></iframe> */}
          <div className={cs.hoursContainer}>
            <h4
              className={`${cs.hoursTitle} flex items-center justify-start gap-2`}
            >
              <span>Clinic Hours</span>
              <Timer size={22} className="text-indigo-800 animate-pulse" />
            </h4>
            <p className={cs.hoursText}>Mon-Sat: 9:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>
      <style>{cs.animationKeyframes}</style>
    </div>
  );
}
