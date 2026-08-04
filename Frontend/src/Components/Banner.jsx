import React from "react";
import { bannerStyles as bs } from "../assets/dummyStyles";
import { motion } from "framer-motion";
import {
  Calendar1Icon,
  Clock1,
  PhoneCall,
  Ribbon,
  ShieldUserIcon,
  Star,
  Stethoscope,
  HeartPulseIcon,
  User2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const MotionHeartPulse = motion(HeartPulseIcon);

export default function Banner() {
  const navigate = useNavigate();

  return (
    // 1. MAIN WRAPPER: Responsive grid container (stretches to full screen)
    <div className="min-h-screen flex flex-col md:grid md:grid-cols-[40%_60%] w-full overflow-x-hidden">
      {/* 2. LEFT COLUMN: 3D Model Frame (Hidden on Mobile, Flex on Desktop/Tablet) */}
      <div className="hidden md:flex md:w-full h-[400px] md:h-full items-center justify-center p-6">
        {/* FIXED: Box wrapper with a max-height limit to perfectly crop and handle scaling layouts gracefully */}
        <div className="w-full h-full max-h-[85vh] flex items-center justify-center relative overflow-hidden rounded-xl">
          <model-viewer
            alt="Animated Human Skeleton"
            src="/animated_human_skeleton_casts_magic_spell (1).glb"
            poster="/shared-assets/models/NeilArmstrong.webp"
            camera-controls
            autoplay
            bounds="tight"
            camera-target="0m 1.2m 0m"
            /* FIXED ZOOM & PERSPECTIVE:
              - Reduced the camera distance constraint radius in camera-orbit down to 75% for a tighter close-up zoom.
              - Changed field-of-view to "auto 42deg" to force the lens closer to the skeleton's upper body frames.
            */
            camera-orbit="0deg 75deg 60%"
            field-of-view="auto 42deg"
            interaction-prompt="none"
            style={{
              width: "100%",
              height: "100%",
              display: "block",
            }}
          ></model-viewer>
        </div>
      </div>

      {/* 3. RIGHT COLUMN: Information & Dashboard Control Content */}
      <div className="w-full flex-1 flex items-center justify-center py-4 px-2 sm:px-6">
        <div className={bs.bannerContainer}>
          <div className={bs.mainContainer}>
            {/* Animated Framework Borders */}
            <div className={bs.borderOutline}>
              <div className={bs.outerAnimatedBand}></div>
              <div className={bs.innerWhiteBorder}></div>
            </div>

            {/* Banner Main Inner Content Box */}
            <div className={bs.contentContainer}>
              <div className={bs.flexContainer}>
                {/* Text & Content Stack Layout */}
                <div className={bs.leftContent}>
                  <div className={bs.headerBadgeContainer}>
                    {/* Stethoscope Icon Wrapper */}
                    <div className={bs.stethoscopeContainer}>
                      <div className={bs.stethoscopeInner}>
                        <Stethoscope className={bs.stethoscopeIcon} />
                      </div>
                    </div>

                    {/* Branding Sequence Title */}
                    <div className={bs.titleContainer}>
                      <h1
                        className={`${bs.title} flex items-center justify-center gap-1`}
                      >
                        {"MediNova".split("").map((char, i, arr) => (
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
                        <span className="flex items-center mt-2">
                          <MotionHeartPulse
                            className="w-8 h-8 sm:w-10 sm:h-10"
                            animate={{
                              // 1. Scale effect (The Pulse)
                              scale: [1, 1.2, 1],
                              // 2. Color effect (Matches your text gradient flavors)
                              color: [
                                "#9333ea",
                                "#e11d48",
                                "#701a75",
                                "#9333ea",
                              ],
                            }}
                            transition={{
                              duration: 2, // Time for one full loop
                              repeat: Infinity, // Loop forever
                              ease: "easeInOut", // Smooth easing function
                            }}
                          />
                        </span>
                      </h1>

                      {/* Stars Rating Visual Indicators */}
                      <div className={bs.starsContainer}>
                        <div className={bs.starsInner}>
                          {[1, 2, 4, 3, 5].map((star) => (
                            <Star className={bs.starIcon} key={star} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Catchy Subheader / Tagline */}
                  <p className={bs.tagline}>
                    Discover the unknown side of wellness
                    <span className={`block ${bs.taglineHighlight}`}>
                      Your health deserves a moment
                    </span>
                  </p>

                  {/* Highlights Grid Panels */}
                  <div className={bs.featuresGrid}>
                    <div
                      className={`${bs.featureItem} ${bs.featureBorderGreen}`}
                    >
                      <Ribbon className={bs.featureIcon} />
                      <span className={bs.featureText}>
                        Certified Specialists
                      </span>
                    </div>

                    <div
                      className={`${bs.featureItem} ${bs.featureBorderBlue}`}
                    >
                      <Clock1 className={bs.featureIcon} />
                      <span className={bs.featureText}>24/7 Availability</span>
                    </div>

                    <div
                      className={`${bs.featureItem} ${bs.featureBorderEmerald}`}
                    >
                      <ShieldUserIcon className={bs.featureIcon} />
                      <span className={bs.featureText}>Safe &amp; Secure</span>
                    </div>

                    <div
                      className={`${bs.featureItem} ${bs.featureBorderPurple}`}
                    >
                      <User2 className={bs.featureIcon} />
                      <span className={bs.featureText}>500+ Doctors</span>
                    </div>
                  </div>

                  {/* Call-to-Action Interactive Buttons */}
                  <div className={bs.ctaButtonsContainer}>
                    {/* Button A: Primary Booking Operation */}
                    <button
                      type="button"
                      onClick={() => navigate("/doctors")}
                      className="group/btn1 focus:active:scale-75 relative overflow-hidden rounded-full border-2 border-fuchsia-800 px-5 py-3 text-sm font-bold cursor-pointer transition-all duration-300 hover:scale-103 bg-gradient-to-b from-fuchsia-800 to-fuchsia-300 inline-flex items-center justify-center"
                    >
                      <span className="absolute inset-0 rounded-full bg-gradient-to-tl from-fuchsia-900 via-pink-600 to-fuchsia-200 scale-0 group-hover/btn1:scale-150 transition-transform duration-700 ease-in-out z-0 pointer-events-none"></span>
                      <span className="relative text-black rounded-full flex items-center gap-2 justify-center z-10 transition-colors duration-500 group-hover/btn1:text-white whitespace-nowrap">
                        <Calendar1Icon className={bs.bookButtonIcon} />
                        <span>book Appointment now</span>
                      </span>
                    </button>

                    {/* Button B: Secondary Emergency Redirection */}
                    <button
                      type="button"
                      onClick={() => (window.location.href = "tel:8795803223")}
                      className="group/btn2 focus:active:scale-75 relative overflow-hidden rounded-full border-2 border-rose-600 px-5 py-3 text-sm font-bold cursor-pointer transition-all duration-300 hover:scale-103 bg-gradient-to-tl from-rose-700 to-rose-400 inline-flex items-center justify-center"
                    >
                      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-800 via-rose-600 to-fuchsia-200 scale-0 group-hover/btn2:scale-150 transition-transform duration-700 ease-in-out z-0 pointer-events-none"></span>
                      <span className="relative text-black rounded-full flex items-center gap-2 justify-center z-10 transition-colors duration-500 group-hover/btn2:text-white whitespace-nowrap">
                        <PhoneCall className={bs.emergencyButtonIcon} />
                        <span>Emergency Call</span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Main Static Flat Background Branding Vector Image */}
                <div className={bs.rightImageSection}>
                  <div className={bs.imageContainer}>
                    <div className={bs.imageFrame}>
                      <img
                        src="/images/Banner.png"
                        alt="banner"
                        className={bs.image}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// import React from "react";
// import { bannerStyles as bs } from "../assets/dummyStyles";
// import {
//   Calendar1Icon,
//   Clock1,
//   PhoneCall,
//   Ribbon,
//   ShieldUserIcon,
//   Star,
//   Stethoscope,
//   User2,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// export default function Banner() {
//   const navigate = useNavigate();

//   return (
//   <>

//  <div className="min-h-screen grid grid-cols-[40%_60%]">
//   {/* Left Side: Blue (40% width) */}
//   <div className="w-full bg-blue-700">

//   </div>

//   {/* Right Side: Green (60% width) */}
//   <div className="w-full bg-green-700">

//   </div>
// </div>

//   </>

//   );
// }

// original

// import React from "react";
// import { bannerStyles as bs } from "../assets/dummyStyles";
// import {
//   Calendar1Icon,
//   Clock1,
//   PhoneCall,
//   Ribbon,
//   ShieldUserIcon,
//   Star,
//   Stethoscope,
//   User2,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// export default function Banner() {
//   const navigate = useNavigate();

//   return (
//     <>
//       <div className={bs.bannerContainer}>
//         <div className={bs.mainContainer}>
//           <div className={bs.borderOutline}>
//             <div className={bs.outerAnimatedBand}></div>
//             <div className={bs.innerWhiteBorder}></div>
//           </div>

//           <div className={bs.contentContainer}>
//             <div className={bs.flexContainer}>
//               <div className={bs.leftContent}>
//                 <div className={bs.headerBadgeContainer}>
//                   {/* Stethoscope Icon */}
//                   <div className={bs.stethoscopeContainer}>
//                     <div className={bs.stethoscopeInner}>
//                       <Stethoscope className={bs.stethoscopeIcon} />
//                     </div>
//                   </div>

//                   {/* Title */}
//                   <div className={bs.titleContainer}>
//                     <h1 className={bs.title}>
//                       {"MediNova+".split("").map((char, i, arr) => (
//                         <span
//                           key={i}
//                           className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl sm:mt-1 font-extrabold bg-gradient-to-r from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 animate-text-sequence"
//                           style={{
//                             "--in": `${i * 0.08}s`,
//                             "--out": `${(arr.length - 1 - i) * 0.08}s`,
//                           }}
//                         >
//                           {char === " " ? "\u00A0" : char}
//                         </span>
//                       ))}
//                     </h1>

//                     {/* Stars */}
//                     <div className={bs.starsContainer}>
//                       <div className={bs.starsInner}>
//                         {[1, 2, 4, 3, 5].map((star) => (
//                           <Star className={bs.starIcon} key={star} />
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Tagline */}
//                 <p className={bs.tagline}>
//                   Discover the unknown side of wellness
//                   <span className={`block ${bs.taglineHighlight}`}>
//                     Your health deserves a moment
//                   </span>
//                 </p>

//                 {/* Features Grid */}
//                 <div className={bs.featuresGrid}>
//                   <div className={`${bs.featureItem} ${bs.featureBorderGreen}`}>
//                     <Ribbon className={bs.featureIcon} />
//                     <span className={bs.featureText}>
//                       Certified Specialists
//                     </span>
//                   </div>

//                   <div className={`${bs.featureItem} ${bs.featureBorderBlue}`}>
//                     <Clock1 className={bs.featureIcon} />
//                     <span className={bs.featureText}>24/7 Availability</span>
//                   </div>

//                   <div className={`${bs.featureItem} ${bs.featureBorderEmerald}`}>
//                     <ShieldUserIcon className={bs.featureIcon} />
//                     <span className={bs.featureText}>Safe &amp; Secure</span>
//                   </div>

//                   <div className={`${bs.featureItem} ${bs.featureBorderPurple}`}>
//                     <User2 className={bs.featureIcon} />
//                     <span className={bs.featureText}>500+ Doctors</span>
//                   </div>
//                 </div>

//                 {/* Button Container */}
//                 <div className={bs.ctaButtonsContainer}>
//                   {/* Button 1: Book Appointment */}
//                   <button
//                     type="button"
//                     onClick={() => navigate("/doctors")}
//                     className="group/btn1 focus:active:scale-75 relative overflow-hidden rounded-full border-2 border-fuchsia-800 px-6 py-3 sm:px-8 sm:py-4 text-md font-bold cursor-pointer transition-all duration-300 hover:scale-103 bg-gradient-to-b from-fuchsia-800 to-fuchsia-300 inline-flex items-center justify-center"
//                   >
//                     <span
//                       className="absolute inset-0 rounded-full bg-gradient-to-tl from-fuchsia-900 via-pink-600 to-fuchsia-200 scale-0 group-hover/btn1:scale-150 transition-transform duration-700 ease-in-out z-0 pointer-events-none"
//                     ></span>

//                     <span className="relative text-black rounded-full flex items-center gap-2 w-auto sm:w-auto justify-center z-10 transition-colors duration-500 group-hover/btn1:text-white">
//                       <Calendar1Icon className={bs.bookButtonIcon} />
//                       <span>book Appointment now</span>
//                     </span>
//                   </button>

//                   {/* Button 2: Emergency Call */}
//                   <button
//                     type="button"
//                     onClick={() => (window.location.href = "tel:8795803223")}
//                     className="group/btn2 focus:active:scale-75 relative overflow-hidden rounded-full border-2 border-rose-600 px-6 py-3 sm:px-8 sm:py-4 text-md font-bold cursor-pointer transition-all duration-300 hover:scale-103 bg-gradient-to-tl from-rose-700 to-rose-400 inline-flex items-center justify-center"
//                   >
//                     <span
//                       className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-800 via-rose-600 to-fuchsia-200 scale-0 group-hover/btn2:scale-150 transition-transform duration-700 ease-in-out z-0 pointer-events-none"
//                     ></span>

//                     <span className="relative text-black rounded-full flex items-center gap-2 w-auto sm:w-auto justify-center z-10 transition-colors duration-500 group-hover/btn2:text-white">
//                       <PhoneCall className={bs.emergencyButtonIcon} />
//                       <span>Emercency Call</span>
//                     </span>
//                   </button>
//                 </div>
//               </div>

//               {/* Image Container */}
//               <div className={bs.rightImageSection}>
//                 <div className={bs.imageContainer}>
//                   <div className={bs.imageFrame}>
//                     <img src="/images/Banner.png" alt="banner" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
