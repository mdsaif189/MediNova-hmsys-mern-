import React from "react";
import Navbar from "../Component/Navbar";

import Backgroundweb from "../Component/Backgroundweb";
import { heroStyles as hs } from "../assets/dummyStyles";
import MediNovaLogo from "../Component/MedinovaLogo";

export default function Hero({ role = "admin", UserName = "Doctor" }) {
  const isDoctor = role === "doctor";
  return (
    <>
      <Backgroundweb>
        <Navbar />

        <main className={hs.mainContainer}>
          <section className={hs.section}>
            <div className={hs.decorativeBg.container}>
              <div className={hs.decorativeBg.blurBackground}>
                <div className={hs.decorativeBg.blurShape}></div>
              </div>

              {/* <div className="backdrop-blur border border-fuchsia-500 rounded-3xl shadow-xl p-3 md:p-3 text-center">
                <div className={hs.logoContainer}>
                  <img src="/logo.png" alt="logo" className={hs.logo} />
                </div>

                <h1 className="text-2xl md:text-3xl font-extrabold mb-1">
                  {isDoctor ? (
                    <span className="bg-gradient-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                      {`Welcome Dr. ${userName}`}
                    </span>
                  ) : (
                    <p className="text-2xl md:text-3xl font-extrabold leading-relaxed tracking-wide m-0 p-0">
                      <span
                        style={{
                          display: "inline-block",
                          backgroundImage:
                            "linear-gradient(to right, #86198f, #9333ea, #ec4899)",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "left center",
                          backgroundSize: "0% 100%",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                          animation: "progressiveReveal 15s linear infinite",
                        }}
                      >
                        WELCOME TO MEDINOVA ADMIN PANEL
                      </span>
                    </p>
                  )}
                </h1>

                <p className={hs.description}>
                  {isDoctor
                    ? "Access your patient records, manage appointments, and review medical reports securely from your dashboard."
                    : "Manage hospital operations, doctors, staff, patient records, and system settings from a centralized control panel."}
                </p>

                

                <div className={hs.infoCards.container}>
                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>Secure Access</h3>

                    <p className={hs.infoCards.cardText}>
                      Role-based login with protected medical data
                    </p>
                  </div>

                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>
                      Real-time management
                    </h3>

                    <p className={hs.infoCards.cardText}>
                      Monitor hospital activity and patient flow.
                    </p>
                  </div>

                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>
                      Medical dashboard
                    </h3>

                    <p className={hs.infoCards.cardText}>
                      clean,fast, and doctor friendly interface.
                    </p>
                  </div>
                </div>
              </div> */}

              {/* FIXED: Added 'conic-spin-card' to the container wrapper */}
              <div className="conic-spin-card  rounded-3xl shadow-xl p-3 md:p-3 text-center">
                <div className={hs.logoContainer}>
                  {/* <img src="/logo.png" alt="logo" className={hs.logo} /> */}
                  {/* <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
                   */}{" "}
                  <MediNovaLogo className="w-14 h-14 md:w-19 md:h-19 transition-transform duration-300 hover:scale-105" />
                </div>

                <h1 className="text-2xl md:text-3xl font-extrabold mb-1">
                  {isDoctor ? (
                    <span className="bg-gradient-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                      {`Welcome Dr. ${userName}`}
                    </span>
                  ) : (
                    <p className="text-2xl md:text-3xl font-extrabold leading-relaxed tracking-wide m-0 p-0">
                      <span
                        style={{
                          display: "inline-block",
                          backgroundImage:
                            "linear-gradient(to right, #86198f, #9333ea, #ec4899)",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "left center",
                          backgroundSize: "0% 100%",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                          animation: "progressiveReveal 15s linear infinite",
                        }}
                      >
                        WELCOME TO MEDINOVA ADMIN PANEL
                      </span>
                    </p>
                  )}
                </h1>

                <p className={hs.description}>
                  {isDoctor
                    ? "Access your patient records, manage appointments, and review medical reports securely from your dashboard."
                    : "Manage hospital operations, doctors, staff, patient records, and system settings from a centralized control panel."}
                </p>

                {/* Info cards */}
                <div className={hs.infoCards.container}>
                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>Secure Access</h3>
                    <p className={hs.infoCards.cardText}>
                      Role-based login with protected medical data
                    </p>
                  </div>

                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>
                      Real-time management
                    </h3>
                    <p className={hs.infoCards.cardText}>
                      Monitor hospital activity and patient flow.
                    </p>
                  </div>

                  <div className={hs.infoCards.card}>
                    <h3 className={hs.infoCards.cardTitle}>
                      Medical dashboard
                    </h3>
                    <p className={hs.infoCards.cardText}>
                      clean,fast, and doctor friendly interface.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </Backgroundweb>
    </>
  );
}

{
  /* <h1 className="text-2xl md:text-3xl font-extrabold bg-linear-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-1">
                  {isDoctor ? (
                    `Welcome Dr.${userName}`
                  ) : (
                    <p className="text-2xl md:text-3xl font-extrabold leading-relaxed tracking-wide">
                      
                      <span className="bg-linear-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-no-repeat bg-clip-text text-transparent bg-[length:0%_100%] bg-left animate-progressive-reveal">
                        WELCOME TO MEDINOVA ADMIN PANEL
                      </span>
                    </p>
                  )}
                </h1> */
}
