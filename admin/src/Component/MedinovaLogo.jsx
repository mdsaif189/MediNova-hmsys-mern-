import React from "react";

export default function MediNovaLogo({ className = "w-32 h-32" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      className={className}
    >
      <defs>
        {/* Dynamic Color-Changing Wing Gradient: Purple -> Cyan -> Blue */}
        <linearGradient id="flyingNovaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" /> {/* Purple */}
          <stop offset="50%" stopColor="#06b6d4" /> {/* Cyan */}
          <stop offset="100%" stopColor="#2563eb" /> {/* Blue */}
        </linearGradient>

        {/* Text: Fuchsia 600 to Rose 600 Gradient */}
        <linearGradient
          id="brandRoseFuchsiaGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#c026d3" /> {/* Fuchsia 600 */}
          <stop offset="100%" stopColor="#e11d48" /> {/* Rose 600 */}
        </linearGradient>

        {/* New Dark Purple Border Gradient */}
        <linearGradient
          id="darkPurpleBorderGrad"
          x1="0%"
          y1="30%"
          x2="60%"
          y2="60%"
        >
          <stop offset="0%" stopColor="#4c1d95" /> {/* Deep Purple 900 */}
          <stop offset="100%" stopColor="#6b21a8" /> {/* Rich Purple 800 */}
        </linearGradient>

        {/* Dedicated Curves for Text Alignment */}
        <path id="leftBrandPath" d="M 28,126 A 93,93 0 0,1 68,48" fill="none" />
        <path
          id="rightBrandPath"
          d="M 172,48 A 93,93 0 0,1 212,126"
          fill="none"
        />
        <path
          id="bottomTextPath"
          d="M 38,164 A 93,93 0 0,0 202,164"
          fill="none"
        />

        <style>{`
          /* Smooth, energetic breathing glow behind the core components */
          @keyframes innerSpectrum {
            0% { filter: drop-shadow(0 0 2px rgba(168, 85, 247, 0.3)); }
            50% { filter: drop-shadow(0 0 8px rgba(6, 182, 212, 0.5)); }
            100% { filter: drop-shadow(0 0 2px rgba(168, 85, 247, 0.3)); }
          }

          /* Fluid flight levitation */
          @keyframes flightLevitate {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-4px); }
          }

          /* Flowing, realistic wing flapping cycles */
          @keyframes leftWingFlap {
            0%, 100% { transform: rotate(0deg) scale(0.61); }
            50% { transform: rotate(-5deg) scaleX(0.64) scaleY(0.59) translateY(2px); }
          }
          @keyframes rightWingFlap {
            0%, 100% { transform: rotate(0deg) scale(0.61); }
            50% { transform: rotate(5deg) scaleX(0.64) scaleY(0.59) translateY(2px); }
          }

          /* Upward serpent energy flow */
          @keyframes snakeAscend {
            0% { stroke-dashoffset: 240; }
            100% { stroke-dashoffset: -240; }
          }

          .master-flight-container {
            transform-origin: 120px 124px;
            animation: flightLevitate 2.5s ease-in-out infinite, innerSpectrum 5s linear infinite;
          }

          .left-wing-safe {
            transform-origin: 120px 132px;
            animation: leftWingFlap 2.5s ease-in-out infinite;
          }

          .right-wing-safe {
            transform-origin: 120px 132px;
            animation: rightWingFlap 2.5s ease-in-out infinite;
          }

          .snakes-looping {
            stroke-dasharray: 80 40;
            animation: snakeAscend 4s linear infinite;
          }

          .brand-text-left, .brand-text-right {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            font-weight: 900;
            letter-spacing: 3px;
            font-size: 19px;
            fill: url(#brandRoseFuchsiaGrad);
          }

          .brand-text-bottom {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            font-weight: 900;
            letter-spacing: 5px;
            font-size: 15px;
            fill: url(#brandRoseFuchsiaGrad);
          }
        `}</style>
      </defs>

      {/* ==================== DARK PURPLE GRADIENT BORDER ==================== */}
      <circle
        cx="120"
        cy="120"
        r="112"
        fill="none"
        stroke="url(#darkPurpleBorderGrad)"
        strokeWidth="5.5"
      />

      {/* ==================== TYPOGRAPHY LAYER ==================== */}
      <g>
        <text className="brand-text-left">
          <textPath href="#leftBrandPath" startOffset="50%" textAnchor="middle">
            MEDI
          </textPath>
        </text>

        <text className="brand-text-right">
          <textPath
            href="#rightBrandPath"
            startOffset="50%"
            textAnchor="middle"
          >
            NOVA
          </textPath>
        </text>

        <text className="brand-text-bottom">
          <textPath
            href="#bottomTextPath"
            startOffset="50%"
            textAnchor="middle"
          >
            HEALTHCARE
          </textPath>
        </text>
      </g>

      {/* ==================== FLOWING CENTRAL EMBLEM CONTAINER ==================== */}
      <g
        className="master-flight-container"
        transform="scale(0.9)"
        transform-origin="120 120"
      >
        {/* LEFT WING (Purple / Cyan / Blue Fluid Motion) */}
        <g fill="url(#flyingNovaGrad)" className="left-wing-safe">
          <path
            d="M120,130 C95,100 50,65 32,70 C18,74 13,95 28,110 C46,123 92,130 120,130 Z"
            opacity="0.95"
          />
          <path d="M30,75 C15,10 5,35 14,65 C18,78 32,83 36,75 Z" />
          <path d="M41,80 C24,18 20,46 27,74 C30,86 42,86 45,77 Z" />
          <path d="M52,87 C38,32 34,58 41,86 C44,97 55,97 57,87 Z" />
          <path d="M63,94 C52,48 48,70 55,97 C58,107 67,105 69,95 Z" />
          <path d="M74,100 C64,62 59,82 66,110 C69,119 78,117 80,107 Z" />
          <path d="M85,107 C77,72 73,92 78,118 C81,127 90,124 92,113 Z" />
          <path
            d="M44,102 C32,114 38,128 50,123 C56,119 54,108 47,102 Z"
            opacity="0.85"
          />
          <path
            d="M57,109 C46,122 53,134 64,129 C71,125 67,114 60,109 Z"
            opacity="0.85"
          />
        </g>

        {/* RIGHT WING (Purple / Cyan / Blue Fluid Motion) */}
        <g fill="url(#flyingNovaGrad)" className="right-wing-safe">
          <path
            d="M120,130 C145,100 190,65 208,70 C222,74 227,95 212,110 C194,123 148,130 120,130 Z"
            opacity="0.95"
          />
          <path d="M210,75 C225,10 235,35 226,65 C222,78 208,83 204,75 Z" />
          <path d="M199,80 C216,18 220,46 213,74 C210,86 198,86 195,77 Z" />
          <path d="M188,87 C202,32 206,58 199,86 C196,97 185,97 183,87 Z" />
          <path d="M177,94 C188,48 192,70 185,97 C182,107 173,105 171,95 Z" />
          <path d="M166,100 C176,62 181,82 174,110 C171,119 162,117 160,107 Z" />
          <path d="M155,107 C163,72 167,92 162,118 C159,127 150,124 148,113 Z" />
          <path
            d="M196,102 C208,114 202,128 190,123 C184,119 186,108 193,102 Z"
            opacity="0.85"
          />
          <path
            d="M183,109 C194,122 187,134 176,129 C169,125 173,114 180,109 Z"
            opacity="0.85"
          />
        </g>

        {/* CADUCEUS SWORD */}
        <g
          stroke="url(#flyingNovaGrad)"
          fill="url(#flyingNovaGrad)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M120,46 L123,158 L120,164 L117,158 Z" strokeWidth="1" />
          <line
            x1="120"
            y1="48"
            x2="120"
            y2="157"
            stroke="#ffffff"
            strokeWidth="1"
            opacity="0.6"
          />
          <path
            d="M 94,158 C 102,162 138,162 146,158"
            strokeWidth="4.5"
            fill="none"
          />
          <line x1="120" y1="160" x2="120" y2="188" strokeWidth="5" />
          <circle cx="120" cy="193" r="4.5" stroke="none" />
        </g>

        {/* TWIN SERPENTS */}
        <g
          fill="none"
          stroke="url(#flyingNovaGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="snakes-looping"
        >
          <path d="M120,155 C82,134 82,118 120,100 C158,82 158,66 120,48 C96,39 103,27 113,27" />
          <path d="M120,155 C158,134 158,118 120,100 C82,82 82,66 120,48 C144,39 137,27 127,27" />
        </g>

        {/* Snake Eyes */}
        <g fill="#ffffff" opacity="0.9" stroke="none">
          <circle cx="110.5" cy="28.5" r="0.8" />
          <circle cx="129.5" cy="28.5" r="0.8" />
        </g>
      </g>
    </svg>
  );
}

// import React from "react";

// export default function MediNovaLogo({ className = "w-20 h-20" }) {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       viewBox="0 0 240 240"
//       className={className}
//     >
//       <defs>
//         {/* Strict Premium Color Palette Gradient */}
//         <linearGradient
//           id="flightWingsGrad"
//           x1="0%"
//           y1="100%"
//           x2="100%"
//           y2="0%"
//         >
//           <stop offset="0%" stopColor="#2563eb" /> {/* Electric Blue */}
//           <stop offset="33%" stopColor="#6366f1" /> {/* Deep Indigo */}
//           <stop offset="66%" stopColor="#8b5cf6" /> {/* Royal Purple */}
//           <stop offset="100%" stopColor="#d946ef" /> {/* Neon Fuchsia */}
//         </linearGradient>

//         <style>{`
//           /* Continuous hue-shifting wheel without fading out */
//           @keyframes glowSpectrum {
//             0% { filter: hue-rotate(0deg) drop-shadow(0 0 4px rgba(139, 92, 246, 0.4)); }
//             50% { filter: hue-rotate(30deg) drop-shadow(0 0 14px rgba(37, 99, 235, 0.6)); }
//             100% { filter: hue-rotate(0deg) drop-shadow(0 0 4px rgba(139, 92, 246, 0.4)); }
//           }

//           /* Whole emblem hovering flight lift */
//           @keyframes emblemLevitate {
//             0%, 100% { transform: translateY(0px); }
//             50% { transform: translateY(-6px); }
//           }

//           /* Left Wing Complex Flapping (Spreads outer feathers more during downstroke) */
//           @keyframes leftWingFlap {
//             0%, 100% { transform: rotate(0deg) scaleX(1); }
//             50% { transform: rotate(-8deg) scaleX(1.05) scaleY(0.98); }
//           }
//           @keyframes leftFeatherFan {
//             0%, 100% { transform: rotate(0deg); }
//             50% { transform: rotate(-4deg) translateX(-2px); }
//           }

//           /* Right Wing Complex Flapping (Symmetric Mirror) */
//           @keyframes rightWingFlap {
//             0%, 100% { transform: rotate(0deg) scaleX(1); }
//             50% { transform: rotate(8deg) scaleX(1.05) scaleY(0.98); }
//           }
//           @keyframes rightFeatherFan {
//             0%, 100% { transform: rotate(0deg); }
//             50% { transform: rotate(4deg) translateX(2px); }
//           }

//           /* Snakes climbing seamlessly up the sword blade */
//           @keyframes snakeAscension {
//             0% { stroke-dashoffset: 240; }
//             100% { stroke-dashoffset: -240; }
//           }

//           .master-flight-container {
//             transform-origin: center;
//             animation: emblemLevitate 2.8s ease-in-out infinite, glowSpectrum 6s linear infinite;
//           }

//           .left-wing-main {
//             transform-origin: 120px 130px;
//             animation: leftWingFlap 2.8s ease-in-out infinite;
//           }
//           .left-feathers-outer {
//             transform-origin: 90px 80px;
//             animation: leftFeatherFan 2.8s ease-in-out infinite;
//           }

//           .right-wing-main {
//             transform-origin: 120px 130px;
//             animation: rightWingFlap 2.8s ease-in-out infinite;
//           }
//           .right-feathers-outer {
//             transform-origin: 150px 80px;
//             animation: rightFeatherFan 2.8s ease-in-out infinite;
//           }

//           .snakes-looping {
//             stroke-dasharray: 80 40;
//             animation: snakeAscension 4.5s linear infinite;
//           }
//         `}</style>
//       </defs>

//       {/* Flight Container controlling levitation and color cycles */}
//       <g className="master-flight-container">
//         {/* ==================== 1. LEFT WING (FULLY OPEN & FLAPPING) ==================== */}
//         <g fill="url(#flightWingsGrad)" className="left-wing-main">
//           {/* Main Wing Bone Structure */}
//           <path
//             d="M120,125 C95,95 45,55 25,60 C10,64 5,85 20,100 C40,115 90,125 120,125 Z"
//             opacity="0.95"
//           />

//           {/* Outer Flight Feathers (Spreads apart on flap) */}
//           <g className="left-feathers-outer">
//             <path d="M22,65 C5,-5 -5,25 5,55 C10,70 25,75 30,65 Z" />
//             <path d="M34,70 C15,5 10,35 18,65 C22,78 35,78 38,68 Z" />
//             <path d="M46,78 C30,20 25,48 32,78 C35,90 48,90 50,78 Z" />
//             <path d="M58,85 C45,35 40,60 48,90 C52,102 62,100 64,88 Z" />
//           </g>

//           {/* Secondary Mid-Feather Layers */}
//           <path d="M70,92 C58,50 52,72 60,102 C64,112 74,110 76,98 Z" />
//           <path d="M82,100 C72,62 68,82 74,112 C78,122 88,118 90,106 Z" />
//           <path d="M94,108 C86,75 82,92 88,120 C92,128 102,124 102,114 Z" />

//           {/* Soft Lower Base Feathers */}
//           <path
//             d="M38,92 C25,105 32,120 45,115 C52,110 50,98 42,92 Z"
//             opacity="0.85"
//           />
//           <path
//             d="M52,100 C40,115 48,128 60,122 C68,118 64,106 56,100 Z"
//             opacity="0.85"
//           />
//           <path
//             d="M68,108 C58,122 65,135 76,128 C84,124 80,114 72,108 Z"
//             opacity="0.85"
//           />
//         </g>

//         {/* ==================== 2. RIGHT WING (FULLY OPEN & FLAPPING) ==================== */}
//         <g fill="url(#flightWingsGrad)" className="right-wing-main">
//           {/* Main Wing Bone Structure */}
//           <path
//             d="M120,125 C145,95 195,55 215,60 C230,64 235,85 220,100 C200,115 150,125 120,125 Z"
//             opacity="0.95"
//           />

//           {/* Outer Flight Feathers (Spreads apart on flap) */}
//           <g className="right-feathers-outer">
//             <path d="M218,65 C235,-5 245,25 235,55 C230,70 215,75 210,65 Z" />
//             <path d="M206,70 C225,5 230,35 222,65 Cast opacity indicators inside templates C218,78 205,78 202,68 Z" />
//             <path d="M194,78 C210,20 215,48 208,78 C205,90 192,90 190,78 Z" />
//             <path d="M182,85 C195,35 200,60 192,90 C188,102 178,100 176,88 Z" />
//           </g>

//           {/* Secondary Mid-Feather Layers */}
//           <path d="M170,92 C182,50 188,72 180,102 C176,112 166,110 164,98 Z" />
//           <path d="M158,100 C168,62 172,82 166,112 C162,122 152,118 150,106 Z" />
//           <path d="M146,108 C154,75 158,92 152,120 C148,128 138,124 138,114 Z" />

//           {/* Soft Lower Base Feathers */}
//           <path
//             d="M202,92 C215,105 208,120 195,115 C188,110 190,98 198,92 Z"
//             opacity="0.85"
//           />
//           <path
//             d="M188,100 C200,115 192,128 180,122 C172,118 176,106 184,100 Z"
//             opacity="0.85"
//           />
//           <path
//             d="M172,108 C182,122 175,135 164,128 C156,124 160,114 168,108 Z"
//             opacity="0.85"
//           />
//         </g>

//         {/* ==================== 3. THE SWORD CRADLE ==================== */}
//         <g
//           stroke="url(#flightWingsGrad)"
//           fill="url(#flightWingsGrad)"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         >
//           {/* Heavy Central Double-Edged Blade */}
//           <path d="M120,25 L124,165 L120,172 L116,165 Z" strokeWidth="1" />
//           {/* Inner Blade Diamond Core Light Deflection */}
//           <line
//             x1="120"
//             y1="28"
//             x2="120"
//             y2="164"
//             stroke="#ffffff"
//             strokeWidth="1.2"
//             opacity="0.5"
//           />
//           {/* Guard Crosshilt */}
//           <path
//             d="M 85,165 C 100,170 140,170 155,165"
//             strokeWidth="6"
//             fill="none"
//           />
//           {/* Textured Handle and Pommel Base Ring */}
//           <line x1="120" y1="168" x2="120" y2="205" strokeWidth="6.5" />
//           <circle cx="120" cy="210" r="6.5" stroke="none" />
//         </g>

//         {/* ==================== 4. TWIN SNAKES SCALING THE BLADE ==================== */}
//         <g
//           fill="none"
//           stroke="url(#flightWingsGrad)"
//           strokeWidth="6.5"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           className="snakes-looping"
//         >
//           <path d="M120,160 C70,135 70,115 120,95 C170,75 170,55 120,30 C90,20 98,4 112,4" />
//           <path d="M120,160 C170,135 170,115 120,95 C70,75 70,55 120,30 C50,20 142,4 128,4" />
//         </g>

//         {/* Snake Eyes Highlights */}
//         <g fill="#ffffff" opacity="0.9" stroke="none">
//           <circle cx="108" cy="6" r="1.2" />
//           <circle cx="132" cy="6" r="1.2" />
//         </g>
//       </g>
//     </svg>
//   );
// }
