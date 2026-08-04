// import React from 'react';
// import { motion } from 'framer-motion';

// export default function Backgroundweb({ children }) {
//   // FIXED: Reduced duration parameters globally to speed up the floating physics
//   const floatVariants = (delay = 0, duration = 3, yRange = [-10, 10]) => ({
//     animate: {
//       y: yRange,
//       rotate: [0, 360],
//       transition: {
//         y: {
//           duration: duration, // Faster vertical up/down cycle
//           repeat: Infinity,
//           repeatType: "reverse",
//           ease: "easeInOut",
//           delay: delay
//         },
//         rotate: {
//           duration: duration * 3, // Faster continuous spin cycle
//           repeat: Infinity,
//           ease: "linear",
//           delay: delay
//         }
//       }
//     }
//   });

//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[linear-gradient(135deg,#e9dbff_0%,#d8b4fe_30%,#f3ebff_70%,#ffffff_100%)]">

//       {/* --- PREMIUM FLOATING MEDICINE BACKGROUND LAYER --- */}
//       <div className="absolute inset-0 pointer-events-none z-0 select-none">

//         {/* Item 1: Rich Dark Purple Capsule (Duration reduced from 7 to 3.2) */}
//         <motion.div
//           variants={floatVariants(0, 3.2, [-8, 8])}
//           animate="animate"
//           className="absolute top-[58%] left-[7%] hidden md:block"
//         >
//           <div className="w-12 h-5 rounded-full border border-purple-400/30 shadow-[0_8px_24px_rgba(107,33,168,0.15)] backdrop-blur-[1px] flex overflow-hidden rotate-[35deg]">
//             <div className="w-1/2 bg-gradient-to-br from-purple-800 to-purple-950"></div>
//             <div className="w-1/2 bg-gradient-to-br from-purple-600 to-purple-700/90"></div>
//           </div>
//         </motion.div>

//         {/* Item 2: Round Amethyst Pill (Duration reduced from 5 to 2.4) */}
//         <motion.div
//           variants={floatVariants(0.4, 2.4, [-12, 12])}
//           animate="animate"
//           className="absolute bottom-[22%] left-[10%]"
//         >
//           <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-700 via-purple-800 to-indigo-950 border border-purple-500/40 shadow-[0_8px_20px_rgba(107,33,168,0.2)] flex items-center justify-center relative">
//             <div className="w-full h-[1px] bg-purple-400/40 absolute top-1/2 left-0 -translate-y-1/2"></div>
//             <div className="absolute inset-[2px] rounded-full border border-purple-400/20 pointer-events-none"></div>
//           </div>
//         </motion.div>

//         {/* Item 3: Deep Violet Cross-Score Mini Pill (Duration reduced from 6.5 to 2.8) */}
//         <motion.div
//           variants={floatVariants(0.8, 2.8, [-7, 7])}
//           animate="animate"
//           className="absolute bottom-[14%] left-[24%]"
//         >
//           <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-900 to-purple-950 border border-purple-700/30 shadow-md flex items-center justify-center relative">
//             <div className="w-full h-[1px] bg-purple-500/30 absolute top-1/2 left-0 -translate-y-1/2"></div>
//             <div className="h-full w-[1px] bg-purple-500/30 absolute top-0 left-1/2 -translate-x-1/2"></div>
//           </div>
//         </motion.div>

//         {/* Item 4: Round Dark Teal/Emerald Pill (Duration reduced from 8 to 3.5) */}
//         <motion.div
//           variants={floatVariants(1.2, 3.5, [-9, 9])}
//           animate="animate"
//           className="absolute bottom-[8%] left-[48%]"
//         >
//           <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-950 border border-emerald-600/30 shadow-[0_8px_24px_rgba(6,78,59,0.15)] flex items-center justify-center relative">
//             <div className="w-full h-[1px] bg-emerald-500/30 absolute top-1/2 left-0 -translate-y-1/2"></div>
//           </div>
//         </motion.div>

//         {/* Item 5: Main Dark Dual-Tone Capsule (Duration reduced from 5.8 to 2.6) */}
//         <motion.div
//           variants={floatVariants(0.2, 2.6, [-10, 10])}
//           animate="animate"
//           className="absolute top-[60%] right-[8%]"
//         >
//           <div className="w-14 h-6 rounded-full border border-purple-500/30 shadow-[0_10px_25px_rgba(74,4,78,0.18)] backdrop-blur-[1px] flex overflow-hidden">
//             <div className="w-1/2 bg-gradient-to-br from-purple-800 via-fuchsia-900 to-fuchsia-950"></div>
//             <div className="w-1/2 bg-gradient-to-br from-purple-600 to-purple-700"></div>
//           </div>
//         </motion.div>

//         {/* Item 6: Small Round Deep Emerald Pill (Duration reduced from 7.2 to 3.0) */}
//         <motion.div
//           variants={floatVariants(1.0, 3.0, [-8, 8])}
//           animate="animate"
//           className="absolute top-[72%] right-[22%] hidden md:block"
//         >
//           <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-700 to-teal-950 border border-emerald-600/20 shadow-md flex items-center justify-center relative">
//             <div className="w-full h-[1px] bg-emerald-400/30 absolute top-1/2 left-0 -translate-y-1/2"></div>
//           </div>
//         </motion.div>

//         {/* Item 7: Micro Dark Charcoal Oblong Pill (Duration reduced from 6.2 to 2.5) */}
//         <motion.div
//           variants={floatVariants(0.6, 2.5, [-11, 11])}
//           animate="animate"
//           className="absolute bottom-[16%] right-[12%]"
//         >
//           <div className="w-10 h-4 rounded-full bg-gradient-to-br from-slate-800 to-purple-950 border border-slate-700/30 shadow-sm flex overflow-hidden">
//             <div className="w-1/2 bg-purple-900/40"></div>
//             <div className="w-1/2 bg-transparent"></div>
//           </div>
//         </motion.div>

//       </div>

//       {/* --- CONTENT CONTAINER --- */}
//       <div className="relative z-10 min-h-screen w-full">
//         {children}
//       </div>

//     </div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";

export default function Backgroundweb({ children }) {
  // Global floating physics engine configuration
  const floatVariants = (delay = 0, duration = 3, yRange = [-10, 10]) => ({
    animate: {
      y: yRange,
      rotate: [0, 360],
      transition: {
        y: {
          duration: duration,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: delay,
        },
        rotate: {
          duration: duration * 3,
          repeat: Infinity,
          ease: "linear",
          delay: delay,
        },
      },
    },
  });

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[linear-gradient(135deg,#e9dbff_0%,#d8b4fe_30%,#f3ebff_70%,#ffffff_100%)] flex flex-col justify-between">
      {/* ================= PREMIUM FLOATING BACKGROUND LAYER ================= */}
      <div className="absolute inset-0 pointer-events-none z-0 select-none flex flex-col justify-between">
        {/* --- FLOATING MEDICAL PILLS (STAGGERED HEIGHTS & RICHER COLORS) --- */}
        <div className="relative w-full h-full flex-grow">
          {/* Item 1 [ODD]: Rich Dark Lavender Capsule (EXTRA LOW) */}
          <motion.div
            variants={floatVariants(0, 3.4, [-6, 6])}
            animate="animate"
            className="absolute bottom-[1%] left-[12%] hidden md:block"
          >
            <div className="w-12 h-5 rounded-full border border-purple-500/40 shadow-[0_8px_20px_rgba(147,51,234,0.2)] backdrop-blur-[1px] flex overflow-hidden rotate-[25deg]">
              <div className="w-1/2 bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="w-1/2 bg-gradient-to-br from-purple-400 to-indigo-600"></div>
            </div>
          </motion.div>

          {/* Item 2 [EVEN]: Deep Amethyst Candy Pill (SLIGHTLY HIGHER) */}
          {/* <motion.div 
            variants={floatVariants(0.4, 2.6, [-8, 8])}
            animate="animate"
            className="absolute bottom-[2%] left-[20%]"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 via-purple-500 to-purple-700 border border-purple-500/50 shadow-md flex items-center justify-center relative">
              <div className="w-full h-[1px] bg-purple-300/60 absolute top-1/2 left-0 -translate-y-1/2"></div>
              <div className="absolute inset-[2px] rounded-full border border-purple-400/30 pointer-events-none"></div>
            </div>
          </motion.div> */}

          {/* Item 3 [ODD]: Royal Indigo Cross-Score Mini Pill (EXTRA LOW) */}
          <motion.div
            variants={floatVariants(0.8, 3.0, [-5, 5])}
            animate="animate"
            className="absolute bottom-[1%] left-[32%]"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 border border-purple-500/40 shadow-sm flex items-center justify-center relative">
              <div className="w-full h-[1px] bg-purple-400/50 absolute top-1/2 left-0 -translate-y-1/2"></div>
              <div className="h-full w-[1px] bg-purple-400/50 absolute top-0 left-1/2 -translate-x-1/2"></div>
            </div>
          </motion.div>

          {/* Item 4 [EVEN]: Solid Teal Emerald Pill (SLIGHTLY HIGHER) */}
          <motion.div
            variants={floatVariants(1.2, 3.8, [-7, 7])}
            animate="animate"
            className="absolute bottom-[1%] left-[46%]"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-300 via-teal-500 to-emerald-600 border border-teal-500/40 shadow-[0_6px_15px_rgba(13,148,136,0.2)] flex items-center justify-center relative">
              <div className="w-full h-[1px] bg-emerald-300/60 absolute top-1/2 left-0 -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Item 5 [ODD]: Deep Velvet Fuchsia Capsule (EXTRA LOW) */}
          <motion.div
            variants={floatVariants(0.2, 2.8, [-8, 8])}
            animate="animate"
            className="absolute bottom-[2%] right-[14%]"
          >
            <div className="w-14 h-6 rounded-full border border-purple-500/40 shadow-[0_8px_20px_rgba(147,51,234,0.2)] backdrop-blur-[1px] flex overflow-hidden rotate-[-15deg]">
              <div className="w-1/2 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-fuchsia-600"></div>
              <div className="w-1/2 bg-gradient-to-br from-purple-400 to-violet-500"></div>
            </div>
          </motion.div>

          {/* Item 6 [EVEN]: Bold Powder Blue Pill (SLIGHTLY HIGHER) */}
          <motion.div
            variants={floatVariants(1.0, 3.2, [-6, 6])}
            animate="animate"
            className="absolute bottom-[0.3%] right-[24%] hidden md:block"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-300 to-indigo-500 border border-purple-400/50 shadow-sm flex items-center justify-center relative">
              <div className="w-full h-[1px] bg-purple-200/50 absolute top-1/2 left-0 -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Item 7 [ODD]: Slate Violet Oblong Pill (EXTRA LOW) */}
          <motion.div
            variants={floatVariants(0.4, 2.7, [-9, 9])}
            animate="animate"
            className="absolute bottom-[0.2px] right-[36%]"
          >
            <div className="w-10 h-4 rounded-full bg-gradient-to-br from-slate-700 to-purple-900 border border-purple-400/40 shadow-sm flex overflow-hidden">
              <div className="w-1/2 bg-purple-500/50"></div>
              <div className="w-1/2 bg-transparent"></div>
            </div>
          </motion.div>
        </div>

        {/* --- SMOOTH TWO-LAYER BOTTOM WAVE GRAPHICS --- */}
        <div className="w-full mt-auto relative">
          <svg
            viewBox="0 0 1440 260"
            className="w-full h-auto block transform translate-y-[2px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Layer 1 (Back Wave): Deep Translucent Lavender */}
            <path
              className="animate-pulse duration-[9000ms]"
              fill="#a468cc"
              fillOpacity="0.35"
              d="M0,160L48,144C96,128,192,96,288,101C384,107,480,149,576,165C672,181,768,171,864,149C960,128,1056,96,1152,90C1248,85,1344,107,1392,117L1440,128L1440,260L1392,260C1344,260,1248,260,1152,260C1056,260,960,260,864,260C768,260,672,260,576,260C480,260,384,260,288,260C192,260,96,260,48,260L0,260Z"
            />

            {/* Layer 2 (Foreground Wave): Solid Opaque Velvet White Blend */}
            <path
              className="animate-pulse duration-[12000ms]"
              fill="#e191fa"
              fillOpacity="0.85"
              d="M0,128L48,138.7C96,149,192,171,288,165.3C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,260L1392,260C1344,260,1248,260,1152,260C1056,260,960,260,864,260C768,260,672,260,576,260C480,260,384,260,288,260C192,260,96,260,48,260L0,260Z"
            />
          </svg>
        </div>
      </div>

      {/* ================= CONTAINER FOR WEB INTERFACE CONTENT ================= */}
      <div className="relative z-10 min-h-screen w-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
