import React, { useEffect, useRef, useState } from "react";

export function ScrollSection({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Keeps updating whenever it enters/leaves the screen
        setIsVisible(entry.isIntersecting);
      },
      {
        root: null, // monitors the viewport
        threshold: 0.1, // starts animating when 10% of the section is visible
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "scale(1) translateY(0px)"
          : "scale(0.70) translateY(40px)",
        transition: "all 1.3s cubic-bezier(0.16, 1, 0.3, 1)", // Premium hardware-accelerated ease-out
        willChange: "transform, opacity", // tells browser to optimize graphics card rendering
      }}
    >
      {children}
    </div>
  );
}
