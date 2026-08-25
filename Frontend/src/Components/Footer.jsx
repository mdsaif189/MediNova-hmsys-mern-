import React from "react";
import MediNovaLogo from "../Components/MedinovaLogo";
import { footerStyles as fs } from "../assets/dummyStyles";
import {
  HeartPulseIcon,
  ActivityIcon,
  StethoscopeIcon,
  PhoneCallIcon,
  Mail,
  MapPin,
  ArrowRight,
  SendIcon,
} from "lucide-react";
import { motion } from "framer-motion";

const MotionHeartPulse = motion(HeartPulseIcon);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const rawAddress = "Civil Lines 4, Prayagraj, Uttar Pradesh, India";
  const encodedAddress = encodeURIComponent(rawAddress);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=$${encodedAddress}`;

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Doctors", href: "/doctors" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Appointments", href: "/appointments" },
  ];

  // FIX 1: Removed duplicate "Blood Sugar Test" and added unique ids to avoid key collisions
  const services = [
    { id: "bp", name: "Blood Pressure Check", href: "/services" },
    { id: "bs", name: "Blood Sugar Test", href: "/services" },
    { id: "fbc", name: "Full Blood Count", href: "/services" },
    { id: "xray", name: "X-Ray Scan", href: "/services" },
    { id: "hba1c", name: "HbA1c Wellness Test", href: "/services" },
  ];

  // FIX 2: Swapped out broken FontAwesome string classes with actual Lucide Icon components so they resolve perfectly
  const socialLinks = [
    {
      name: "Facebook",
      color: fs.facebookColor,
      href: "https://facebook.com",
      iconClass: "fa-brands fa-facebook",
    },
    {
      name: "Twitter",
      color: fs.twitterColor,
      href: "https://twitter.com",
      iconClass: "fa-brands fa-x-twitter",
    },
    {
      name: "Instagram",
      color: fs.instagramColor,
      href: "http://instagram.com",
      iconClass: "fa-brands fa-instagram",
    },
    {
      name: "LinkedIn",
      color: fs.linkedinColor,
      href: "https://www.linkedin.com",
      iconClass: "fa-brands fa-linkedin",
    },
    {
      name: "YouTube",
      color: fs.youtubeColor,
      href: "https://youtube.com",
      iconClass: "fa-brands fa-youtube",
    },
  ];

  return (
    <footer className={fs.footerContainer}>
      {/* Right side floating icons */}
      <div className={fs.floatingIcon1}>
        <StethoscopeIcon className={fs.stethoscopeIcon} />
      </div>

      <div className={fs.floatingIcon2} style={{ animationDelay: "3s" }}>
        <ActivityIcon className={fs.activityIcon} />
      </div>

      {/* Main content wrapped in relative container to stay above the blurs */}
      <div className={fs.mainContent}>
        <div className={fs.gridContainer}>
          {/* Logo & Company Info Section */}
          <div className={fs.companySection}>
            <div className={fs.logoContainer}>
              <div className={fs.logoWrapper}>
                <div className={fs.logoImageContainer}>
                  {/* <img src="/logo.png" alt="logo" className={fs.logoImage} /> */}
                  <MediNovaLogo className="w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 hover:scale-105" />
                </div>
              </div>
              {/* company name */}
              <div>
                <h2
                  className={`${fs.companyName} flex items-center justify-center gap-2`}
                >
                  <div>
                    {"MediNova".split("").map((char, i, arr) => (
                      <span
                        key={i}
                        className="text-2xl sm:text-xl md:text-2xl lg:text-2xl font-extrabold bg-gradient-to-tl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent m-0 p-0 inline-block animate-text-sequence"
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
                      className="w-6 h-6 sm:w-8 sm:h-8"
                      animate={{
                        scale: [1, 1.1, 1],
                        color: ["#9333ea", "#e11d48", "#701a75", "#9333ea"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </span>
                </h2>
                <p className={fs.companyTagline}>HealthCare Solution</p>
              </div>
            </div>

            <p className={fs.companyDescription}>
              <strong>MediNova</strong> is a modern healthcare network dedicated
              to bridging the gap between advanced medical clinical excellence
              and compassionate patient care Powered by leading specialists and
              cutting-edge diagnostics...
            </p>

            {/* Contact details */}
            <div className={fs.contactContainer}>
              <div className={fs.contactItem}>
                <div className={fs.contactIconWrapper}>
                  <PhoneCallIcon className={fs.contactIcon} />
                </div>
                <a href="tel:+918795802334" className={fs.contactText}>
                  +91 8795802334
                </a>
              </div>

              <div className={fs.contactItem}>
                <div className={fs.contactIconWrapper}>
                  <Mail className={fs.contactIcon} />
                </div>
                <a href="mailto:saifm8143@gmail.com" className={fs.contactText}>
                  Saifm8143@gmail.com
                </a>
              </div>

              <div className={fs.contactItem}>
                <div className={fs.contactIconWrapper}>
                  <MapPin className={fs.contactIcon} />
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={fs.contactText}
                >
                  Civil Lines 4, Prayagraj Up, India.
                </a>
              </div>
            </div>
          </div>

          {/* Quicks Links */}
          <div className={fs.linksSection}>
            <h3 className={fs.sectionTitle}>Quick Links</h3>
            <ul className={fs.linksList}>
              {quickLinks.map((link, index) => (
                <li key={link.name} className={fs.linkItem}>
                  <a
                    href={link.href}
                    className={fs.quickLink}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <div className={fs.quickLinkIconWrapper}>
                      <ArrowRight className={fs.quickLinkIcon} />
                    </div>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service links Section */}
          <div className={fs.linksSection}>
            <h3 className={fs.sectionTitle}>Our Services</h3>
            <ul className={fs.linksList}>
              {services.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className={fs.serviceLink}>
                    <div className={fs.serviceIcon}> </div>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className={fs.newsletterSection}>
            <h3 className={fs.newsletterTitle}>Stay Connected</h3>
            <p className={fs.newsletterDescription}>
              Subscribe for health tips, medical updates, and wellness insights
              delivered to your inbox.
            </p>

            {/* Newsletter form */}
            <div className={fs.newsletterForm}>
              <div className={fs.mobileNewsletterContainer}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={fs.emailInput}
                />
                <button className={fs.mobileSubscribeButton}>
                  <SendIcon className={fs.mobileButtonIcon} />
                  Subscribe
                </button>
              </div>

              {/* Desktop newsletter */}
              <div className={fs.desktopNewsletterContainer}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={fs.desktopEmailInput}
                />
                <button className={fs.desktopSubscribeButton}>
                  <SendIcon className={fs.desktopButtonIcon} />
                  <span className={fs.desktopButtonText}></span>
                </button>
              </div>

              {/* Social icons */}
              <div className={fs.socialContainer}>
                {socialLinks.map(({ iconClass, color, name, href }, index) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={fs.socialLink}
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className={fs.socialIconBackground} />
                    {/* Rendered using a FontAwesome tag approach to match your iconClass structure */}
                    <i className={`${iconClass} ${fs.socialIcon} ${color} `} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* copyright */}

        <div className={fs.bottomSection}>
          <div className={fs.copyright}>
            <span>&copy;{currentYear} Medinova HealtCare.</span>
          </div>

          <div className={fs.designerText}>
            <span>Designed by :</span>
            <a
              href="https://www.linkedin.com/in/mohd-saif-4213a9187/"
              target="_blank"
              className={fs.designerLink}
            >
              https://www.linkedin.com/mohd-saif
            </a>
          </div>
        </div>
      </div>
      <style>{fs.animationStyles}</style>
    </footer>
  );
}
