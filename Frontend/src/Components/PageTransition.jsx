import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const PageTransition = ({ children }) => {
  const canvasRef = useRef(null);
  // FIX 1: Renamed state to represent horizontal directions
  const [isGoingLeft, setIsGoingLeft] = useState(true);

  useEffect(() => {
    // 1. Alternate direction via sessionStorage
    const currentCount = parseInt(
      sessionStorage.getItem("route_click_count") || "1",
      10,
    );

    // FIX 2: Odd clicks = Right to Left. Even clicks = Left to Right.
    const leftDirection = currentCount % 2 !== 0;
    setIsGoingLeft(leftDirection);
    sessionStorage.setItem("route_click_count", (currentCount + 1).toString());

    // 2. Setup Canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // 🌟 INCREASED SIZE = FEWER BLOCKS
    const pixelSize = 68;
    const cols = Math.ceil(canvas.width / pixelSize);
    const rows = Math.ceil(canvas.height / pixelSize);

    // Create pixels with randomized progress values
    const pixels = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // FIX 3: Base delay now depends on columns (c) and cols instead of rows
        // If leftDirection is true (Right to Left): Blocks on the right disappear first.
        // If leftDirection is false (Left to Right): Blocks on the left disappear first.
        const baseDelay = leftDirection ? (cols - c) / cols : c / cols;

        pixels.push({
          x: c * pixelSize,
          y: r * pixelSize,
          threshold: baseDelay * 0.4 + Math.random() * 0.4,
        });
      }
    }

    let progress = 0;
    // 🌟 SLIGHTLY ADJUSTED SPEED FOR MASSIVE BLOCKS
    const speed = 0.02;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      progress += speed;

      let activePixelsLeft = false;

      pixels.forEach((p) => {
        if (p.threshold > progress) {
          activePixelsLeft = true;

          // 🌟 SMOOTHNESS BUFF: Calculate individual alpha fade out for each block
          const lifeLeft = p.threshold - progress;
          const alpha = Math.min(1, lifeLeft * 6); // Smoothly transitions alpha to 0

          // Create gradient matching your light fuchsia layout theme
          const grad = ctx.createLinearGradient(
            p.x,
            p.y,
            p.x + pixelSize,
            p.y + pixelSize,
          );
          grad.addColorStop(0, `rgba(245, 208, 254, ${alpha})`); // fuchsia-200
          grad.addColorStop(0.3, `rgba(240, 171, 252, ${alpha})`); // fuchsia-300
          grad.addColorStop(0.9, `rgba(250, 232, 255, ${alpha})`); // fuchsia-100

          ctx.fillStyle = grad;
          // Subtracted 1.5 to leave a super clean, minimal digital grid gap between large blocks
          ctx.fillRect(p.x, p.y, pixelSize - 1.5, pixelSize - 1.5);
        }
      });

      if (activePixelsLeft && progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [children]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-fuchsia-50">
      {/* 1. ULTRA-SMOOTH CANVAS PIXEL LAYER */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-50"
      />

      {/* 2. THE CONTENT CONTAINMENT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.35, delay: 0.17 },
        }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="relative w-full min-h-screen z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageTransition;

// import React from "react";
// import { motion } from "framer-motion";

// const PageTransition = ({ children }) => {
//   return (
//     <div className="relative w-full min-h-screen overflow-hidden bg-fuchsia-200">
//       {/* 1. LIGHT FUCHSIA GRADIENT BACK-PAGE LAYER */}
//       <motion.div
//         className="fixed inset-0 z-50 bg-gradient-to-tr from-fuchsia-200 via-purple-300 to-pink-100 pointer-events-none"
//         initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
//         animate={{
//           clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
//           transition: { duration: 0.65, ease: [0.3, 0.8, 0.4, 1] },
//         }}
//         exit={{
//           clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)",
//           transition: { duration: 0.4, ease: [0.3, 0, 0.2, 1] },
//         }}
//       />

//       {/* 2. THE ACTUAL DASHBOARD CONTENT LAYER */}
//       <motion.div
//         initial="initialState"
//         animate="animateState"
//         exit="exitState"
//         variants={{
//           // Page starts clipped out on the right side like a folded book page
//           initialState: {
//             clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
//             x: 20, // Subtle forward momentum shift
//           },
//           // Symmetrically sweeps across to the left, unfolding flawlessly
//           animateState: {
//             clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
//             x: 0,
//             transition: {
//               duration: 0.65,
//               ease: [0.25, 1, 0.5, 1], // Fluid momentum curve
//             },
//           },
//           // Sweeps out toward the left axis as it turns over
//           exitState: {
//             clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
//             x: -20,
//             transition: {
//               duration: 0.4,
//               ease: "easeInOut",
//             },
//           },
//         }}
//         className="relative w-full min-h-screen z-10"
//       >
//         {children}
//       </motion.div>
//     </div>
//   );
// };

// export default PageTransition;

// import React from "react";
// import { motion } from "framer-motion";

// const PageTransition = ({ children }) => {
//   return (
//     <motion.div
//       initial="initialState"
//       animate="animateState"
//       exit="exitState"
//       transition={{ duration: 0.35 }}
//       variants={{
//         initialState: {
//           opacity: 0,
//           clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//         },
//         animateState: {
//           opacity: 1, // Changed to 1 so the page actually fades in and becomes visible
//           clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//         },
//         exitState: {
//           clipPath: "polygon(48% 0%, 48% 0%, 65% 100%, 34% 100%)",
//         },
//       }}
//       className="w-full min-h-screen"
//     >
//       {children}
//     </motion.div>
//   );
// };

// export default PageTransition;
