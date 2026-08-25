import React, { useEffect, useState } from "react";
import { homeDoctorsStyles as hs, iconSize } from "../assets/dummyStyles";
import { button, div, link, section } from "motion/react-client";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { ChevronRight, Medal, MedalIcon, MousePointer2Off } from "lucide-react";

export default function HomeDoctor({ previewCount = 8 }) {
  const API_BASE = "https://medinova-backenddd-j54a.onrender.com";
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // To fetch doctors from server side

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/api/doctors`);
        const json = await res.json().catch(() => null);

        if (!res.ok) {
          const msg =
            (json && json.message) || `Failed to load doctors (${res.status})`;
          if (!mounted) return;
          setError(msg);
          setDoctors([]);
          setLoading(false);
          return;
        }
        const items = (json && (json.data || json)) || [];
        const normalized = (Array.isArray(items) ? items : []).map((d) => {
          const id = d._id || d.id;
          const image =
            d.imageUrl || d.image || d.imageSmall || d.imageSrc || "";
          const available =
            (typeof d.availability === "string"
              ? d.availability.toLowerCase() === "available"
              : typeof d.available === "boolean"
                ? d.available
                : d.availability === true) || d.availability === "Available";
          return {
            id,
            name: d.name || "Unknown",
            specialization: d.specialization || "",
            image,
            experience:
              d.experience || d.experience === 0 ? String(d.experience) : "",
            fee: d.fee ?? d.price ?? 0,
            available,
            raw: d,
          };
        });

        if (!mounted) return;
        setDoctors(normalized);
      } catch (err) {
        if (!mounted) return;
        console.error("load doctors error:", err);
        setError("Network error while loading doctors.");
        setDoctors([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [API_BASE]);

  const preview = doctors.slice(0, previewCount);

  return (
    <section className={hs.section}>
      <div className={hs.container}>
        <div className={hs.header}>
          {/* title & subtitle */}
          <h1 className={hs.title}>
            Our{" "}
            <span className={hs.titleSpan}>
              {"Medical Team".split("").map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
                  style={{
                    "--in": `${i * 0.08}s`,
                    "--out": `${(arr.length - 1 - i) * 0.08}s`,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </h1>

          <p className={hs.subtitle}>
            Book appointments quickly with our varified speciallist.
          </p>
        </div>
        {/* error / retry */}
        {error ? (
          <div className={hs.errorContainer}>
            <div className={hs.errorText}>{error}</div>

            <button
              onClick={() => {
                setLoading(true);
                setError("");
                (async () => {
                  try {
                    const res = await fetch(`${API_BASE}/api/doctors`);
                    const json = await res.json().catch(() => null);
                    const items = (json && (json.data || json)) || [];
                    const normalized = (Array.isArray(items) ? items : []).map(
                      (d) => {
                        const id = d._id || d.id;
                        const image = d.imageUrl || d.image || "";
                        const available =
                          (typeof d.availability === "string"
                            ? d.availability.toLowerCase() === "available"
                            : typeof d.available === "boolean"
                              ? d.available
                              : d.availability === true) ||
                          d.availability === "Available";
                        return {
                          id,
                          name: d.name || "Unknown",
                          specialization: d.specialization || "",
                          image,
                          experience: d.experience || "",
                          fee: d.fee ?? d.price ?? 0,
                          available,
                          raw: d,
                        };
                      },
                    );
                    setDoctors(normalized);
                    setError("");
                  } catch (err) {
                    console.error(err);
                    setError("Network error while loading doctors.");
                    setDoctors([]);
                  } finally {
                    setLoading(false);
                  }
                })();
              }}
              className=" focus:active:scale-75 relative group  overflow-hidden border-1  w-32 h-12 rounded-4xl text-md font-bold cursor-pointer  hover:scale-105 transition-transform ease-in-out
       duration-300 bg-fuchsia-300 mt-5 hover:-translate-y-2"
            >
              <span className="absolute inset-0 flex items-center justify-center group-hover:-translate-y-full transition-transform duration-300 ">
                Retry
              </span>

              <span
                className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-[-2] bg-linear-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200
          text-white rounded-t-sm transition-transform duration-500  "
              >
                Let's go!
              </span>
            </button>
          </div>
        ) : null}{" "}
        {/* it will re fetch the api to get response*/}
        {loading ? (
          <div className={hs.skeletonGrid}>
            {Array.from({ length: previewCount }).map((_, i) => (
              <div key={i} className={hs.skeletonCard}>
                <div className={hs.skeletonImage}></div>
                <div className={hs.skeletonText1}></div>
                <div className={hs.skeletonText2}></div>
                <div className="flex gap-2 mt-auto">
                  <div className={hs.skeletonButton}></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // doctor Card

          <div className={hs.doctorsGrid}>
            {preview.map((doctor) => (
              <motion.article
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 3 }}
                key={doctor.id || doctor.name}
                className={hs.article}
              >
                {doctor.available ? (
                  <Link
                    to={`/doctors/${doctor.id}`}
                    state={{ doctor: doctor.raw || doctor }}
                  >
                    <div className={hs.imageContainerAvailable}>
                      <img
                        src={doctor.image || "/placeholder-doctor.jpg"}
                        alt={doctor.name}
                        loading="lazy"
                        className={hs.image}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/placeholder-doctor.jpg";
                        }}
                      />
                    </div>
                  </Link>
                ) : (
                  <div className={hs.imageContainerUnavailable}>
                    <img
                      src={doctor.image || "/placeholder-doctor.jpg"}
                      alt={doctor.name}
                      loading="lazy"
                      className={hs.image}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder-doctor.jpg";
                      }}
                    />

                    <div className={hs.unavailableBadge}>Not available</div>
                  </div>
                )}
                {/* body */}

                <div className={hs.cardBody}>
                  <h3 className={hs.doctorName} id={`doctor-${doctor.id}-name`}>
                    {doctor.name}
                  </h3>

                  <p className={hs.specialization}>{doctor.specialization}</p>

                  <div className={hs.experienceContainer}>
                    <div className={hs.experienceBadge}>
                      <MedalIcon className={`${iconSize.small} h-4`} />
                      <span>{doctor.experience} years Experience</span>
                    </div>
                  </div>
                  {/* Button */}

                  <div className={hs.buttonContainer}>
                    <div className="w-full">
                      {doctor.available ? (
                        <Link
                          to={`/doctors/${doctor.id}`}
                          state={{ doctor: doctor.raw || doctor }}
                          className={hs.buttonAvailable}
                        >
                          <button
                            type="button"
                            className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-12  text-md font-bold cursor-pointer  hover:scale-105 
                           duration-300 bg-linear-to-l from-fuchsia-600 to-fuchsia-300"
                          >
                            <span
                              className="absolute inset-0 rounded-full bg-linear-to-tl from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                             transition-transform duration-800 ease-in-out z-0 "
                            ></span>

                            <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                              <ChevronRight size={18} /> Book Now
                            </span>
                          </button>
                        </Link>
                      ) : (
                        <button disabled className={hs.buttonUnavailable}>
                          <MousePointer2Off className="w-5 h-5" />
                          Not Available
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <style>{hs.customCSS}</style>
    </section>
  );
}
