import React from "react";
import { certificationStyles as cs } from "../assets/dummyStyles";

import C3 from "../assets/C3.png";
import C1 from "../assets/C1.png";
import C2 from "../assets/C2.png";
import C4 from "../assets/C4.svg";
import C5 from "../assets/C5.png";
import C6 from "../assets/C6.png";
import C7 from "../assets/C7.svg";

export default function Certification() {
  const certifications = [
    { id: 1, name: "Medical Commission", image: C1, type: "international" },
    { id: 2, name: "Government Approved", image: C2, type: "government" },
    {
      id: 3,
      name: "NABH Accredited",
      image: C3,
      alt: "NABH Accreditation",
      type: "healthcare",
    },
    { id: 4, name: "Medical Council", image: C4, type: "government" },
    {
      id: 5,
      name: "Quality Healthcare",
      image: C5,
      alt: "Quality Healthcare",
      type: "healthcare",
    },
    {
      id: 6,
      name: "Paramedical Council",
      image: C6,
      alt: "Patient Safety",
      type: "healthcare",
    },
    {
      id: 7,
      name: "Ministry of Health",
      image: C7,
      alt: "Ministry of Health",
      type: "government",
    },
  ];

  const duplicatedCertifications = [
    ...certifications,
    ...certifications,
    ...certifications,
  ];

  return (
    // starting container
    <div className={cs.container}>
      <div className={cs.backgroundGrid}>
        <div className={cs.topLine}></div>

        {/* grid conatiner for images */}
        <div className={cs.gridContainer}>
          <div className={cs.grid}>
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className={cs.gridCell}></div>
            ))}
          </div>
        </div>
      </div>

      {/*  content wrapper */}

      <div className={cs.contentWrapper}>
        <div className={cs.headingContainer}>
          <div className={cs.headingInner}>
            <div className={cs.leftLine}></div>
            <div className={cs.rightLine}></div>
            {/* Title */}
            <h2 className={cs.title}>
              {"CERTIFIED & EXCELLENCE".split("").map((char, i, arr) => (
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
              {/* <span className={cs.titleText}>CERTIFIED & EXCELLENCE</span> */}
            </h2>
          </div>
          {/* paragraph */}
          <p className={cs.subtitle}>
            Goverment recognized & internationally accredited healthcare
            standars
          </p>

          {/* badge */}

          <div className={cs.badgeContainer}>
            <div className={cs.badgeDot}></div>
            <span className={cs.badgeText}>OFFICIALLY CERTIFIED</span>
          </div>
        </div>

        {/* logo container */}
        <div className={cs.logosContainer}>
          <div className={cs.logosInner}>
            <div className={cs.logosFlexContainer}>
              <div className={cs.logosMarquee}>
                {duplicatedCertifications.map((cert, index) => (
                  <div key={`cert-${cert.id}-${index}`} className={cs.logoItem}>
                    <div className="relative">
                      <img
                        src={cert.image}
                        alt={cert.name}
                        className={cs.logoImage}
                      />
                    </div>
                    <span className={cs.logoItem}>{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{cs.animationStyles}</style>
    </div>
  );
}
