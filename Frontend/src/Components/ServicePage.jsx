import React, { useEffect, useState } from "react";
import {
  servicePageStyles as ss,
  serviceCardStyles as sc,
} from "../assets/dummyStyles";
import { motion } from "framer-motion";
import { ChevronsRight, HeartPulseIcon, MousePointer2Off } from "lucide-react";
import { Link } from "react-router-dom";
import { section } from "motion/react-client";

const MotionHeartPulse = motion(HeartPulseIcon);

// Helper Function
const PlaceholderImg = "/placeholder-service.jpg";

const ServiceCard = ({ service }) => {
  const hasSrcSet =
    !!service.imageSrcSet ||
    (!!service.imageSmall && !!service.imageMedium && !!service.imageLarge);

  const src = service.imageUrl || service.image || service.imageSmall || "";
  const srcSet =
    service.imageSrcSet ||
    (service.imageSmall || service.image
      ? `${service.imageSmall || src} 480w, ${
          service.imageMedium || src
        } 768w, ${service.imageLarge || src} 1200w`
      : null);

  const name = service.name || "Service";

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 2 }}
      className={sc.card}
    >
      <div className={sc.imageContainer} aria-hidden="true">
        {hasSrcSet ? (
          <picture className={sc.picture}>
            {service.imageWebp && (
              <source srcSet={service.imageWebp} type="image/webp" />
            )}
            {service.imageSrcSet ? (
              <img
                src={src || PlaceholderImg}
                srcSet={service.imageSrcSet}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                alt={name}
                loading="lazy"
                decoding="async"
                className={sc.responsiveImage}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = PlaceholderImg;
                }}
              />
            ) : (
              <img
                src={src || PlaceholderImg}
                srcSet={srcSet || undefined}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                alt={name}
                loading="lazy"
                decoding="async"
                className={sc.responsiveImage}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = PlaceholderImg;
                }}
              />
            )}
          </picture>
        ) : (
          <img
            src={src || PlaceholderImg}
            alt={name}
            loading="lazy"
            decoding="async"
            className={sc.fallbackImage}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = PlaceholderImg;
            }}
          />
        )}
      </div>

      <div className={sc.content}>
        <h3 className={sc.serviceName}>{name}</h3>

        <div className={sc.buttonContainer}>
          {service.available ? (
            <Link
              to={`/services/${service.id}`}
              state={{ service: service.raw || service }}
              aria-label={`Book ${name}`}
            >
              <button
                type="button"
                className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-10  text-md font-bold cursor-pointer  hover:scale-105 
                 duration-300 bg-linear-to-tl from-fuchsia-600 to-fuchsia-400"
              >
                <span
                  className="absolute inset-0 rounded-full bg-linear-to-br from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150  
                   transition-transform duration-800 ease-in-out z-0 "
                ></span>

                <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center  group-hover:text-white z-10 transition-colors duration-500 ">
                  <ChevronsRight className="w-5 h-5" aria-hidden="true" />
                  Book Now
                </span>
              </button>
            </Link>
          ) : (
            <button
              disabled
              className={sc.buttonUnavailable}
              aria-label={`${name} not available`}
            >
              <MousePointer2Off className="w-5 h-5" aria-hidden="true" />
              Not Available
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function ServicePage() {
  const API_BASE = "https://medinova-backenddd-j54a.onrender.com";
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🌟 FIX: Defined previewCount state here (set to 8 by default, adjust as needed)
  const [previewCount, setPreviewCount] = useState(8);

  async function loadServices() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/services`);
      const json = await res.json().catch(() => null);

      if (!res.ok) {
        const msg =
          (json && json.message) || `Failed to load services (${res.status})`;
        setError(msg);
        setServices([]);
        setLoading(false);
        return;
      }

      const items = (json && (json.data || json)) || [];
      const normalized = (Array.isArray(items) ? items : []).map((s) => {
        const id = s._id || s.id;
        const image = s.imageUrl || s.image || s.imageSmall || "";
        const available =
          typeof s.available === "boolean"
            ? s.available
            : typeof s.availability === "string"
              ? s.availability.toLowerCase() === "available"
              : s.availability === "Available" || s.available === true;

        return {
          id,
          name: s.name || "Service",
          shortDescription: s.shortDescription || s.about || "",
          image,
          imageSmall: s.imageSmall || null,
          imageMedium: s.imageMedium || null,
          imageLarge: s.imageLarge || null,
          imageSrcSet: s.imageSrcSet || null,
          imageWebp: s.imageWebp || null,
          price: s.price ?? s.fee ?? 0,
          available,
          raw: s,
        };
      });

      setServices(normalized);
    } catch (err) {
      console.error("load services error:", err);
      setError("Network error while loading services.");
      setServices([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, [API_BASE]);

  const shown = services.slice(0, previewCount);

  return (
    <>
      <div className={ss.pageContainer}>
        <div className={ss.maxWidthContainer}>
          {/* Header */}
          <header className={ss.header}>
            <h1
              className={`${ss.title} flex items-center justify-center gap-2`}
            >
              <div>
                {" Our Diagnostic Services".split("").map((char, i, arr) => (
                  <span
                    key={i}
                    className="text-2xl sm:text-[20px] md:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-br from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
            <p className={ss.subtitle}>
              Your health deserves precision. Count on us for accurate testing
            </p>
          </header>

          {/* Error State */}
          {error && !loading && (
            <div className={ss.errorContainer}>
              <div className={ss.errorText}> {error}</div>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={loadServices}
                  type="button"
                  className="focus:active:scale-75 relative group overflow-hidden rounded-full border-2 border-fuchsia-600 py-3 px-12 text-md font-bold cursor-pointer hover:scale-105 duration-300 bg-linear-to-tl from-fuchsia-600 to-fuchsia-400"
                >
                  <span className="absolute inset-0 rounded-full bg-linear-to-tr from-fuchsia-950 via-pink-600 to-fuchsia-200 scale-0 group-hover:scale-150 transition-transform duration-800 ease-in-out z-0"></span>
                  <span className="relative text-black rounded-full flex items-center gap-2 w-full sm:w-auto justify-center group-hover:text-white z-10 transition-colors duration-500">
                    Retry
                  </span>
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <section className={ss.skeletonGrid}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={ss.skeletonCard}>
                  <div className={ss.skeletonImage}></div>
                  <div className={ss.skeletonText1}></div>
                  <div className={ss.skeletonText2}></div>
                  <div className={ss.skeletonButton}></div>
                </div>
              ))}
            </section>
          ) : (
            <section className={ss.servicesGrid}>
              {shown.length > 0 ? (
                shown.map((s) => (
                  <ServiceCard key={s.id || s.name} service={s} />
                ))
              ) : (
                <div className={ss.emptyState}>No Service Available</div>
              )}
            </section>
          )}
        </div>
      </div>
    </>
  );
}
