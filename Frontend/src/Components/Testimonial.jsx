import React, { useEffect, useRef, useState } from "react";
import { testimonialStyles as ts } from "../assets/dummyStyles";
import { motion } from "framer-motion";
import { HeartPulseIcon, Star } from "lucide-react";

const MotionHeartPulse = motion(HeartPulseIcon);

export default function Testimonial() {
  const scrollRefLeft = useRef(null);
  const scrollRefRight = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Cardiologist",
      rating: 5,
      text: "The appointment booking system is incredibly efficient. It saves me valuable time and helps me focus on patient care.",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      type: "doctor",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Patient",
      rating: 5,
      text: "Scheduling appointments has never been easier. The interface is intuitive and reminders are very helpful!",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
      type: "patient",
    },
    {
      id: 3,
      name: "Dr. Robert Martinez",
      role: "Pediatrician",
      rating: 4,
      text: "This platform has streamlined our clinic operations significantly. Patient management is much more organized.",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
      type: "doctor",
    },
    {
      id: 4,
      name: "Emily Williams",
      role: "Patient",
      rating: 5,
      text: "Booking appointments online 24/7 is a game-changer. The confirmation system gives me peace of mind.",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      type: "patient",
    },
    {
      id: 5,
      name: "Dr. Amanda Lee",
      role: "Dermatologist",
      rating: 5,
      text: "Excellent platform for managing appointments. Automated reminders reduce no-shows dramatically.",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
      type: "doctor",
    },
    {
      id: 6,
      name: "David Thompson",
      role: "Patient",
      rating: 5,
      text: "The wait time has reduced significantly since using this platform. Very convenient and user-friendly!",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
      type: "patient",
    },
  ];

  const leftTestimonials = testimonials.filter((t) => t.type === "doctor");
  const rightTestimonials = testimonials.filter((t) => t.type === "patient");

  useEffect(() => {
    const scrollLeft = scrollRefLeft.current;
    const scrollRight = scrollRefRight.current;
    if (!scrollLeft || !scrollRight) return;

    let scrollSpeed = 0.5; // preserved animation speed
    let rafId;

    const smoothScroll = () => {
      if (!isPaused) {
        scrollLeft.scrollTop += scrollSpeed;
        scrollRight.scrollTop -= scrollSpeed;

        // seamless infinite loop
        if (scrollLeft.scrollTop >= scrollLeft.scrollHeight / 2) {
          scrollLeft.scrollTop = 0;
        }
        if (scrollRight.scrollTop <= 0) {
          scrollRight.scrollTop = scrollRight.scrollHeight / 2;
        }
      }
      rafId = requestAnimationFrame(smoothScroll);
    };

    rafId = requestAnimationFrame(smoothScroll);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? ts.activeStar : ts.inactiveStar}>
        <Star className={ts.star} />
      </span>
    ));

  const TestimonialCard = ({ testimonial, direction }) => (
    <div
      className={`${ts.testimonialCard} ${
        direction === "left" ? ts.leftCardBorder : ts.rightCardBorder
      }`}
    >
      <div className={ts.cardContent}>
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className={ts.avatar}
        />
        <div className={ts.textContainer}>
          <div className={ts.nameRoleContainer}>
            <div>
              <h4
                className={`${ts.name} ${
                  direction === "left" ? ts.leftName : ts.rightName
                }`}
              >
                {testimonial.name}
              </h4>
              <p className={ts.role}>{testimonial.role}</p>
            </div>
            <div className={ts.starsContainer}>
              {renderStars(testimonial.rating)}
            </div>
          </div>

          <p className={ts.quote}>"{testimonial.text}"</p>

          {/* Stars on small screens beneath text */}
          <div className={ts.mobileStarsContainer}>
            {renderStars(testimonial.rating)}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className={ts.container}>
        {/* testimonial header */}
        <div className={ts.headerContainer}>
          {/* text header animation */}
          <h2 className={`${ts.title} flex items-center justify-center gap-3`}>
            <div>
              {"Voice of Trust".split("").map((char, i, arr) => (
                <span
                  key={i}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-br from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
          <p className={ts.subtitle}>
            See how our healthcare platform is transforming the medical
            experience for doctors and patients alike.
          </p>
        </div>
        {/* testimonial container */}
        <div
          className={ts.grid}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className={`${ts.columnContainer} ${ts.leftColumnBorder}`}>
            <div className={`${ts.columnHeader} ${ts.leftColumnHeader}`}>
              👩‍⚕️ Medical Professionals
            </div>

            <div
              onTouchStart={() => setIsPaused(true)}
              onTouchStart={() => setIsPaused(false)}
              ref={scrollRefLeft}
              className={ts.scrollContainer}
            >
              {[...leftTestimonials, ...leftTestimonials].map((t, i) => (
                <TestimonialCard
                  key={`L-${i}`}
                  testimonial={t}
                  direction="left"
                />
              ))}
            </div>
          </div>
          {/* testimonial co;umb container */}
          <div className={`${ts.columnContainer} ${ts.rightColumnBorder}`}>
            <div className={`${ts.columnHeader} ${ts.rightColumnHeader}`}>
              🧑‍💼 Patients
            </div>

            {/* patient card */}

            <div
              onTouchStart={() => setIsPaused(true)}
              onTouchStart={() => setIsPaused(false)}
              ref={scrollRefRight}
              className={ts.scrollContainer}
            >
              {[...rightTestimonials, ...rightTestimonials].map((t, i) => (
                <TestimonialCard
                  key={`R-${i}`}
                  testimonial={t}
                  direction="Right"
                />
              ))}
            </div>
          </div>
        </div>
        <style>{ts.animationStyles}</style>
      </div>
    </>
  );
}
