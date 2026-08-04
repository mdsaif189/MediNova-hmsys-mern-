// assets/dummyStyles.js

export const appointmentPageStyles = {
  // Main container styles
  pageContainer: "min-h-screen font-serif py-10 px-4",
  maxWidthContainer: "max-w-6xl mx-auto",

  // Title styles
  doctorTitle: "text-3xl font-bold text-emerald-700 text-center mb-6",
  serviceTitle: "text-3xl font-bold text-blue-700 text-center mb-6",

  // Loading and empty states
  loadingText:
    "text-center text-zinc-600 py-4 flex items-center justify-center gap-2",
  serviceLoadingText:
    "text-centertext-zinc-600 py-4 flex items-center justify-center gap-2",
  emptyStateText: "text-center text-rose-700 py-4",
  serviceEmptyStateText: "text-center text-blue-700 py-4",

  // Grid layouts
  doctorGrid:
    "grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12",
  serviceGrid:
    "grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-10",
};

export const cardStyles = {
  // Doctor appointment card
  doctorCard:
    " rounded-3xl p-6 animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg  flex flex-col items-center",
  serviceCard:
    " animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg rounded-3xl p-6 shadow-md",

  // Image containers
  doctorImageContainer:
    "w-28 h-28 rounded-full border-4 border-fuchsia-500 shadow-md bg-fuchsia-100 flex items-center justify-center overflow-hidden",
  serviceImageContainer:
    "w-28 h-28 rounded-full border-4 border-blue-500 mx-auto bg-blue-100 flex items-center justify-center overflow-hidden",

  // Images
  image: "w-full h-full object-cover",

  // Text styles
  doctorName:
    "text-xl md:text-sm xl:text-md whitespace-nowrap lg:text-lg font-semibold mt-4 text-center",
  serviceName:
    "text-xl md:text-sm lg:text-md xl:text-lg font-semibold text-center mt-4",
  specialization: "text-sm text-fuchsia-600 mt-1",
  price: "text-center text-blue-600 font-semibold text-lg mt-2",

  // Date and time containers
  dateContainer:
    "mt-4 rounded-full border bg-fuchsia-200 border-fuchsia-600 py-1 px-3 w-full flex justify-center gap-2",
  serviceDateContainer:
    "mt-4 rounded-full border bg-blue-100 border-blue-600 py-1 px-3 flex justify-center gap-2 text-sm",
  timeContainer:
    "mt-2 rounded-full border bg-fuchsia-200 border-fuchsia-600 py-1 px-3 w-full flex justify-center gap-2",
  serviceTimeContainer:
    "mt-2 rounded-full border bg-blue-100 border-blue-600 py-1 px-3 flex justify-center gap-2 text-sm",

  // Badges container
  badgesContainer: "mt-4 flex justify-center gap-2",

  // Rescheduled text
  rescheduledText: "mt-3 text-center xl:text-md text-sm text-blue-700",
  serviceRescheduledText:
    "mt-3 text-center xl:text-md xl:whitespace-nowrap text-sm text-blue-700",
  rescheduledSpan: "font-semibold xl:line-clamp-2",
};

export const badgeStyles = {
  paymentBadge: {
    online:
      "px-3 py-1 rounded-full font-semibold text-xs bg-green-100 text-green-700 border border-green-300 flex items-center gap-1",
    cash: "px-3 py-1 rounded-full font-semibold text-xs bg-yellow-100 text-yellow-700 border border-yellow-300 flex items-center gap-1",
  },

  statusBadge: {
    completed:
      "px-3 py-1 rounded-full font-semibold text-xs bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1",
    confirmed:
      "px-3 py-1 rounded-full font-semibold text-xs bg-green-100 text-green-700 border border-green-200 flex items-center gap-1",
    pending:
      "px-3 py-1 rounded-full font-semibold text-xs bg-yellow-100 text-yellow-700 border border-yellow-200 flex items-center gap-1",
    canceled:
      "px-3 py-1 rounded-full font-semibold text-xs bg-red-100 text-red-700 border border-red-200 flex items-center gap-1",
    default:
      "px-3 py-1 rounded-full font-semibold text-xs bg-blue-100 text-blue-700 border border-blue-200 flex items-center gap-1",
  },
};

// Icon size helper
export const iconSize = {
  small: "w-3",
  medium: "w-4",
};

// assets/dummyStyles.js

export const bannerStyles = {
  // Banner container styles
  bannerContainer: "relative  w-full max-w-7xl mx-auto my-10 px-9",

  // Main container with animated border
  mainContainer:
    "animate__animated animate__zoomInUp relative rounded-3xl shadow-2xl overflow-hidden group",

  // Banner container styles
  // CHANGED: Increased max-w to max-w-7xl and removed my-4 to maximize width and clear vertical external gaps
  bannerContainer: "relative w-full max-w-7xl mx-auto",

  // Main container with animated border
  // CHANGED: Added w-full to make sure the card scales up to fill all horizontal screen space provided
  mainContainer:
    "animate__animated animate__zoomInUp relative w-full rounded-3xl shadow-2xl overflow-hidden group bg-white",

  // Border outline styles

  // Banner container styles
  // CHANGED: Added transform -translate-y-4 sm:-translate-y-6 to nudge the whiteboard just slightly upward from the absolute center line
  bannerContainer:
    "relative w-full max-w-7xl mx-auto mt-0 transform -translate-y-9 sm:-translate-y-9",

  // Main container with animated border
  mainContainer:
    "animate__animated animate__zoomInUp relative w-full rounded-3xl shadow-2xl overflow-hidden group bg-white",

  // Border outline styles
  borderOutline: "absolute inset-0 rounded-3xl p-[3px] pointer-events-none",
  outerAnimatedBand:
    "absolute inset-0 rounded-3xl bg-linear-to-r from-fuchsia-500 via-indigo-600 to-cyan-600 animate-[spin_3s_linear_infinite] opacity-90",
  innerWhiteBorder: "absolute inset-0.5 rounded-3xl bg-[rgba(233,217,250,1)] ",

  // Content container
  contentContainer:
    "relative z-20 pt-12 pb-12 sm:pt-16 sm:pb-16 px-4 sm:px-8 lg:p-16",

  // Layout styles
  flexContainer:
    "flex flex-col xl:flex-row items-center justify-between gap-6 w-full max-w-none",

  leftContent:
    "flex-[1.4] text-center xl:text-left w-full flex flex-col items-center xl:items-start",
  rightImageSection: "flex-1 relative w-full hidden sm:block",

  // Header with badge
  headerBadgeContainer:
    "flex flex-col sm:flex-row items-center justify-center xl:justify-start mb-1 lg:mb-2 gap-4 w-full",
  stethoscopeContainer: "relative shrink-0",
  stethoscopeInner:
    "animate-pulse relative bg-linear-to-br from-fuchsia-200 to-fuchsia-500 p-3 rounded-full shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300",
  stethoscopeIcon: "w-7 h-7 text-zinc-700",

  // Title styles
  titleContainer: "font-[pacifico] text-center xl:text-left",
  title:
    "text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-0 leading-none",
  titleGradient:
    "text-transparent bg-linear-to-r from-green-600 to-emerald-600 bg-clip-text",

  // Stars
  starsContainer: "flex items-center justify-center xl:justify-start mt-0.5",
  starsInner: "flex gap-1",
  starIcon: "w-4 h-4 fill-yellow-400 text-yellow-700",

  // Tagline
  tagline:
    "text-base sm:text-lg md:text-xl font-light text-zinc-700 mb-2 leading-tight text-center xl:text-left",
  taglineHighlight:
    "text-transparent bg-linear-to-l from-fuchsia-800 to-pink-600 bg-clip-text font-bold",

  // Features grid
  featuresGrid:
    "grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 text-xs sm:text-sm w-full max-w-3xl",
  featureItem:
    "flex items-center justify-center xl:justify-start bg-linear-to-tr from-fuchsia-400 to-fuchsia-200 backdrop-blur-sm p-2.5 px-4 rounded-full shadow-sm border",
  featureIcon: "w-4 h-4 text-fuchsia-900 mr-2 shrink-0",
  featureText: "text-zinc-800 font-medium whitespace-nowrap",

  // Feature border colors
  featureBorderGreen: "border-fuchsia-700",
  featureBorderBlue: "border-indigo-800",
  featureBorderEmerald: "border-rose-800",
  featureBorderPurple: "border-purple-700",

  // CTA Buttons container
  ctaButtonsContainer:
    "flex flex-col sm:flex-row gap-3 justify-center xl:justify-start w-full",

  bookButtonIcon: "w-4 h-4",
  emergencyButtonIcon: "w-4 h-4",

  // Image section elements inside right split window
  imageContainer: "relative w-full max-w-xl mx-auto",
  imageFrame:
    "relative transform transition-transform duration-500 overflow-hidden rounded-xl",
  image:
    "w-full object-cover h-56 sm:h-64 md:h-80 lg:h-[360px] transition-transform duration-700",
};

// Border outline styles
//   borderOutline: "absolute   inset-0 rounded-3xl p-[3px] pointer-events-none",
//   outerAnimatedBand:
//     "absolute inset-0 rounded-3xl bg-linear-to-r from-fuchsia-500 via-indigo-600 to-cyan-600 animate-[spin_3s_linear_infinite] opacity-90",
//   innerWhiteBorder: "absolute inset-0.5 rounded-3xl bg-[rgba(233,217,250,1)]",

//   // Content container
//   contentContainer: "relative z-20 p-4 sm:p-8 md:p-5 lg:p-12",

//   // Layout styles
//   flexContainer: "flex flex-col lg:flex-row items-center justify-between gap-8",
//   leftContent: "flex-1 text-center lg:text-left",
//   rightImageSection: "flex-1 relative w-full",

//   // Header with badge
//   headerBadgeContainer:
//     "flex flex-col lg:flex-row items-center justify-center lg:justify-start mb-4 lg:mb-6 gap-4",
//   stethoscopeContainer: "relative",
//   stethoscopeInner:
//     " animate-pulse relative bg-linear-to-br from-fuchsia-200 to-fuchsia-500 p-3 rounded-full shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300",
//   stethoscopeIcon: "w-7 h-7 text-zinc-700",

//   // Title styles
//   titleContainer: "font-[pacifico] ",
//   title:
//     "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-1",
//   titleGradient:
//     "text-transparent bg-linear-to-r from-green-600 to-emerald-600 bg-clip-text",

//   // Stars
//   starsContainer: "flex items-center justify-center lg:justify-start mt-1",
//   starsInner: "flex gap-1",
//   starIcon: "w-4 h-4 fill-yellow-400 text-yellow-700",

//   // Tagline
//   tagline:
//     "text-lg sm:text-xl md:text-2xl lg:text-2xl font-light text-zinc-700 mb-4 leading-tight",
//   taglineHighlight:
//     "text-transparent bg-linear-to-l from-fuchsia-800 to-pink-600 bg-clip-text font-bold",

//   // Features grid
//   featuresGrid:
//     "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-sm sm:text-base",
//   featureItem:
//     "flex items-center justify-center lg:justify-start bg-linear-to-tr from-fuchsia-400 to-fuchsia-200 backdrop-blur-sm p-3 rounded-full shadow-sm border",
//   featureIcon: "w-5 h-5 text-fuchsia-900 mr-3",
//   featureText: "text-zinc-800 font-medium",

//   // Feature border colors
//   featureBorderGreen: "border-fuchsia-700",
//   featureBorderBlue: "border-indigo-800",
//   featureBorderEmerald: "border-rose-800",
//   featureBorderPurple: "border-purple-700",

//   // CTA Buttons container
//   ctaButtonsContainer:
//     "flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start",

//   // Book appointment button
//   bookButton:
//     "group relative lg:whitespace-nowrap bg-linear-to-r from-green-500 to-emerald-300 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold transform transition-all duration-300 shadow-2xl hover:shadow-3xl overflow-hidden text-sm sm:text-base",
//   bookButtonOverlay:
//     "absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000",
//   bookButtonContent: "relative flex items-center justify-center gap-2",
//   bookButtonIcon: "w-4 h-4 sm:w-5 sm:h-5",

//   // Emergency call button
//   emergencyButton:
//     "group border-2 lg:whitespace-nowrap border-red-400 text-red-600 bg-red-300 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold transform transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:bg-red-400/80 text-sm sm:text-base",
//   emergencyButtonContent: "flex items-center justify-center gap-2",
//   emergencyButtonIcon: "w-4 h-4 sm:w-5 sm:h-5",

//   // Image section
//   imageContainer: "relative w-full max-w-md mx-auto",
//   imageFrame:
//     "relative transform transition-transform duration-500 overflow-hidden rounded-xl",
//   image:
//     "w-full object-cover h-56 sm:h-72 md:h-96 lg:h-[360px] xl:h-[420px] transition-transform duration-700",
// };

export const commonStyles = {
  // Common utility styles can be added here for reuse across components
  textCenter: "text-center",
  textLeft: "text-left",
  flexCol: "flex flex-col",
  flexRow: "flex flex-row",
  itemsCenter: "items-center",
  justifyCenter: "justify-center",
  justifyStart: "justify-start",
  gap4: "gap-4",
  mb4: "mb-4",
  mb6: "mb-6",
};

// dummyStyles.js - Centralized CSS styles for all components

export const certificationStyles = {
  // Container styles
  container:
    "relative py-6 bg-linear-to-brfrom-emerald-50 via-green-50 to-teal-50 overflow-hidden",

  // Background styles
  backgroundGrid: "absolute inset-0",
  topLine:
    "absolute top-0 left-0 w-full h-1 bg-linear-to-tl from-fuchsia-500 via-fuchsia-700 to-transparent opacity-50",
  gridContainer: "absolute inset-0 opacity-[0.02]",
  grid: "grid grid-cols-12 gap-4 w-full h-full",
  gridCell: "border border-green-300 rounded",

  // Content wrapper
  contentWrapper: "relative max-w-7xl mx-auto px-2 sm:px-6 lg:px-8",

  // Heading styles
  headingContainer: "text-center mb-12",
  headingInner: "relative inline-block",
  leftLine:
    "absolute -left-20 top-1/2 w-16 h-0.5 bg-linear-to-br from-transparent to-fuchsia-600",
  rightLine:
    "absolute -right-20 top-1/2 w-16 h-0.5 bg-linear-to-br from-transparent to-fuchsia-800",
  title: "text-3xl lg:text-6xl font-serif text-zinc-800 mb-4 tracking-tight",
  titleText:
    "bg-linear-to-br from-green-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent",
  subtitle:
    "animate__animated animate__fadeInLeft text-lg text-zinc-700 max-w-2xl mx-auto leading-relaxed font-medium tracking-wide",
  badgeContainer:
    "animate__animated animate__fadeInRight inline-flex items-center px-5 py-2.5 bg-black/5 border border-fuchsia-600 rounded-full mt-6 backdrop-blur-sm",
  badgeDot: "w-2.5 h-2.5 bg-fuchsia-800 rounded-full animate-pulse mr-3",
  badgeText:
    " text-fuchsia-800 font-semibold animate-pulse tracking-wide text-sm",

  // Logos container
  logosContainer: "relative mb-10",
  logosInner: "relative p-4 mx-auto max-w-9xl",
  logosFlexContainer: "flex overflow-hidden",
  logosMarquee: "flex animate-marquee-single whitespace-nowrap py-3",
  logoItem:
    "inline-flex flex-col items-center mx-6 transform transition-all duration-500 group",
  logoImage: "w-16 h-16 object-contain filter transition-all duration-500",
  logoText:
    "mt-3 font-serif italic text-sm font-semibold text-zinc-800 text-center max-w-[120px] leading-tight group-hover:text-fuchsia-600 transition-colors duration-300",

  // Animation keyframes and class (to be added via style tag)
  animationStyles: `
    @keyframes marquee-single {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }
    .animate-marquee-single {
      animation: marquee-single 40s linear infinite;
    }
  `,
};

// Add to existing dummyStyles.js

export const contactPageStyles = {
  // Page container
  pageContainer:
    "min-h-screen  py-12 px-4 sm:px-6 md:px-8 lg:px-20 font-serif relative overflow-hidden",

  // Background accents
  bgAccent1:
    "hidden md:block absolute top-20 left-10 w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-18 animate-pulse",
  bgAccent2:
    "hidden lg:block absolute bottom-0 right-10 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-10 animate-spin-slow",

  // Grid and layout
  gridContainer:
    "max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start",

  // Form container
  formContainer:
    "relative  rounded-3xl animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg p-6 sm:p-8 md:p-10 transition-all",

  // Text styles
  formTitle: "text-3xl sm:text-4xl font-extrabold text-emerald-800 mb-2",
  formSubtitle:
    "text-sm sm:text-md text-zinc-700 animate__animated animate__fadeInRight mb-6 italic",

  // Form layout
  formGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4",
  formSpace: "space-y-5",

  // Labels
  label: "text-zinc-800 text-sm font-semibold flex items-center gap-2",

  // Inputs
  input:
    "w-full px-4 py-2 mt-1 outline-none border border-fuchsia-600 bg-fuchsia-100 rounded-full cursor-pointer hover:bg-fuchsia-200 hover:scale-[1.03] transition-transform duration-300 text-sm sm:text-base",
  textarea:
    "w-full px-4 py-2 mt-1 outline-none border border-fuchsia-600 bg-fuchsia-100 rounded-lg cursor-pointer hover:bg-fuchsia-200 hover:scale-[1.03] transition-transform duration-300 transition-shadow text-sm sm:text-base",

  // Error messages
  error: "text-xs text-rose-600 mt-1",

  // Button container
  buttonContainer: "flex flex-col md:flex-row items-center gap-3",
  button:
    "w-full md:w-auto flex items-center gap-2 justify-center bg-emerald-600 text-white px-5 py-2 rounded-full shadow-lg transition-transform active:scale-95",
  sentMessage: "text-emerald-700 italic text-sm animate-pulse",

  // Info container
  infoContainer: "space-y-6",
  infoCard:
    " p-4 sm:p-6 shadow-xl rounded-3xl animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg",
  infoTitle:
    "text-xl sm:text-2xl font-bold mb-2 bg-gradient-to-bl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent",
  infoText: "text-sm sm:text-md text-zinc-700",
  infoItem: "mt-3 flex items-center gap-2 text-sm text-zinc-700 sm:text-md",

  // Map
  map: "w-full h-56 sm:h-64 md:h-72 lg:h-72 rounded-3xl shadow-2xl border-1 border-fuchsia-600 hover:shadow-fuchsia-700 transition-all duration-400",

  // Hours container
  hoursContainer:
    "rounded-3xl p-4 shadow-inner animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] transition-[all] duration-300 ease-in-out overflow-hidden animate-conic-card backdrop-blur-lg",
  hoursTitle:
    "text-lg sm:text-xl font-semibold mb-1 bg-gradient-to-tl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent",
  hoursText: "text-zinc-700 text-sm sm:text-md",

  // Animation keyframes
  animationKeyframes: `
    .animate-spin-slow {
      animation: spin 15s linear infinite;
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `,
};

// Add to existing dummyStyles.js file

export const doctorsPageStyles = {
  // Main container
  mainContainer:
    "min-h-screen  py-8 sm:py-10 px-3 sm:px-6 relative overflow-hidden",

  // Background shapes
  backgroundShape1:
    "absolute -top-40 -right-32 w-72 h-72 sm:w-96 sm:h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse",
  backgroundShape2:
    "absolute -bottom-40 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse animation-delay-2000",

  // Wrapper
  wrapper: "max-w-7xl mx-auto relative z-10 font-serif",

  // Header
  headerContainer: "text-center mb-8 sm:mb-10 animate-fade-in",
  headerTitle:
    "text-2xl sm:text-4xl md:text-3xl lg:text-4xl font-bold mb-3 tracking-tight",
  headerSubtitle:
    "animate__animated animate__fadeInRight text-sm sm:text-base text-zinc-700 font-light",

  // Search bar
  searchContainer: "flex justify-center mb-8 sm:mb-12 animate-slide-up",
  searchWrapper:
    "relative w-full max-w-xl transition-all duration-500 px-2 sm:px-0",
  searchInput:
    "   w-full py-3 sm:py-3 pl-12 pr-10 text-sm sm:text-lg rounded-full border border-fuchsia-600 bg-fuchsia-200 text-zinc-800 placeholder-zinc-500 shadow-md sm:shadow-lg focus:outline-none hover:bg-fuchsia-300 hover:scale-[1.02] transition-transform duration-300",
  searchIcon:
    "  absolute left-4 top-3 sm:top-4 text-fuchsia-600 w-5 h-5 sm:w-6 sm:h-6",
  clearButton:
    "absolute right-3 top-3 sm:top-4 text-zinc-600 hover:text-zinc-950 cursor-pointer hover:scale-[1.04] transition-transform duration-300",

  // Error area
  errorContainer: "text-center mb-6",
  errorText: "text-sm text-rose-600 mb-2",
  retryButton: "px-4 py-2 rounded-full bg-fuchsia-600 text-white",

  // Loading skeleton
  skeletonGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8",
  skeletonCard:
    "animate-pulse bg-fuchsia-200 backdrop-blur-md rounded-3xl p-4 sm:p-5 md:p-6 text-center transition-all duration-300",
  skeletonImage:
    "relative mx-auto mb-4 w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-36 lg:h-36 bg-black/12 backdrop-blur-md rounded-full",
  skeletonName: "h-5 bg-black/15 backdrop-blur-md rounded w-3/4 mx-auto mb-2",
  skeletonSpecialization:
    "h-4 bg-black/15 backdrop-blur-md rounded w-1/2 mx-auto mb-3",
  skeletonButton:
    "h-8 bg-black/15 backdrop-blur-md rounded w-full mx-auto mt-4",

  // Doctors grid
  doctorsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 sm:gap-8 transition-all duration-300",

  // Doctor card
  doctorCard:
    " animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-md rounded-3xl p-4 sm:p-5 md:p-4 text-center ",
  doctorCardUnavailable: "opacity-80",

  // Doctor image container
  imageContainer:
    "relative mx-auto mb-4 w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-36 lg:h-36",
  imageContainerUnavailable: "opacity-70 cursor-not-allowed",
  doctorImage:
    "w-full h-full rounded-full object-cover border-4 border-fuchsia-400 shadow-lg transform transition-transform duration-300 group-hover:scale-105",
  doctorImageUnavailable: "border-4 border-zinc-600 shadow-md",

  // Doctor info
  doctorName:
    "text-base sm:text-lg md:text-md whitespace-nowrap lg:text-lg font-bold text-zinc-900 mb-1",
  doctorSpecialization:
    "text-sm sm:text-sm md:text-sm text-fuchsia-500 font-medium mb-3",

  // Experience badge
  experienceBadge:
    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4 border border-fuchsia-500 bg-black/7 backdrop-blur-[3px] shadow-sm",
  experienceIcon: "w-4 h-4",

  // Book button (available)
  bookButton:
    "w-full inline-flex items-center justify-center gap-2 py-2 rounded-full font-medium transition-all duration-300 text-sm bg-linear-to-r from-emerald-300 to-teal-500 text-white hover:shadow-lg",
  bookButtonIcon: "w-5 h-5",

  // Not available button
  notAvailableButton:
    "w-full inline-flex items-center justify-center gap-2 py-2 rounded-full font-medium bg-zinc-500 text-zinc-700 cursor-not-allowed text-sm",
  notAvailableIcon: "w-5 h-5",

  // No results
  noResults:
    "col-span-full text-center py-10 text-zinc-900  font-medium text-base animate-fade-in",

  // Show more button
  showMoreContainer: "flex justify-center mt-8 sm:mt-10",
  showMoreButton:
    "flex items-center cursor-pointer gap-2 px-5 py-2.5 bg-linear-to-br from-fuchsia-600 to-fuchsia-400 text-white rounded-full text-md font-semibold shadow-md hover:shadow-lg transition-all duration-300",
  showMoreIcon: "w-5 h-5",

  // Link focus styles
  focusRing:
    "focus:outline-none focus:ring-2 focus:ring-fuchsia-400 rounded-full",

  // Animation styles
  animationFadeIn: "animate-fade-in",
  animationFadeInUp: "animate-fade-in-up",
  animationSlideUp: "animate-slide-up",
};

// Footer styles
export const footerStyles = {
  //   "relative font-serif bg-linear-to-tr from-fuchsia-400 via-indigo-100 to-fuchsia-300 border-t border-fuchsia-300 overflow-hidden",
  // Added 'isolate' to ensure the blur elements stay strictly behind your text content
  footerContainer:
    "relative font-serif bg-black/10 background-blur-md border-t border-fuchsia-500 overflow-hidden isolate",

  // Floating icons
  floatingIcon1: "absolute top-5 right-5 animate-float hidden md:block",
  floatingIcon2: "absolute top-1/3 left-5 animate-float hidden md:block",
  stethoscopeIcon: "w-8 h-8 text-fuchsia-600",
  activityIcon: "w-5 h-5 text-fuchsia-600",

  // Main content
  mainContent:
    "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10",
  gridContainer:
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12 mb-10 text-center lg:text-left",

  // Company info
  companySection: "lg:col-span-1 flex flex-col items-center lg:items-start",
  logoContainer:
    "flex items-center space-x-2 mb-5 transform transition-transform duration-500",
  logoWrapper: "relative",
  logoImageContainer:
    "relative w-18 h-18 md:w-18 md:h-18 lg:w-20 lg:h-20 p-1 transform transition-transform duration-400",
  logoImage: "w-full h-full object-contain",
  companyName:
    "text-2xl md:text-3xl lg:text-3xl font-bold bg-linear-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent font-['Poppins'] tracking-tight",
  companyTagline:
    "text-zinc-600 font-serif text-xs md:text-sm font-semibold tracking-wide mt-1",
  companyDescription:
    "text-zinc-600 font-serif italic mb-5 leading-relaxed text-sm md:text-base font-light",

  // Contact info
  contactContainer: "space-y-3 w-full md:w-auto",
  contactItem:
    "flex items-center justify-center md:justify-start space-x-3 text-zinc-800 hover:text-zinc-950 transition-all duration-300 group  hover:scale-[1.03] transition-transform duration-300 hover:translate-x-0 md:hover:translate-x-1",
  contactIconWrapper:
    "w-9 h-9 md:w-10 md:h-10 bg-fuchsia-200 animate-pulse rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm",
  contactIcon: "w-4 h-4 text-fuchsia-600",
  contactText: "text-sm font-medium",

  // Links sections
  linksSection: "lg:col-span-1",
  sectionTitle:
    "text-lg md:text-xl font-bold animate-pulse bg-gradient-to-bl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent mb-4 mt-3 relative inline-block",
  linksList: "space-y-2",
  linkItem: "w-full",

  // Quick Links
  quickLink:
    "flex items-center justify-center md:justify-start text-zinc-700 hover:text-zinc-950 hover:scale-[1.04] transition-all duration-300 group text-sm md:text-base font-medium py-2 px-3 rounded-lg ",
  quickLinkIconWrapper:
    "w-7 h-7 bg-fuchsia-100 animate-pulse rounded-full flex items-center justify-center mr-3",
  quickLinkIcon: "w-3 h-3 text-fuchsia-600",

  // Services
  serviceLink:
    "hover:translate-x-1 flex items-center justify-center md:justify-start text-zinc-700 hover:text-zinc-950 hover:scale-[1.04] transition-all duration-300 group text-sm md:text-base font-medium py-2 px-3 rounded-lg ",
  serviceIcon: "w-3 h-3 bg-fuchsia-600 animate-pulse rounded-full mr-3",

  // Newsletter & Social
  newsletterSection: "lg:col-span-1 flex flex-col items-center lg:items-start",
  newsletterTitle:
    "text-lg mt-2 md:text-xl font-bold animate-pulse bg-gradient-to-br from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent mb-4",
  newsletterDescription:
    "text-zinc-700 text-sm md:text-base mb-4 font-light text-center lg:text-left",
  newsletterForm: "w-full max-w-md",

  // Mobile newsletter
  mobileNewsletterContainer: "flex flex-col gap-3 lg:hidden",
  emailInput:
    "w-full px-4 py-3 text-base text-zinc-800 bg-fuchsia-100 border-2 border-fuchsia-500 rounded-full transition-all duration-300 shadow-sm placeholder-zinc-500",
  mobileSubscribeButton:
    "w-full inline-flex items-center cursor-pointer  justify-center gap-2 py-3 rounded-full bg-linear-to-r from-fuchsia-500 to-fuchsia-700 hover:scale-[1.02] hover:bg-linear-to-tr from-indigo-700 to-fuchsia-400 text-white font-semibold transition-all duration-300",
  mobileButtonIcon: "w-4 h-4",

  // Desktop newsletter
  desktopNewsletterContainer: "relative hidden lg:block",
  desktopEmailInput:
    "w-full px-6 py-4 text-base text-zinc-800 bg-fuchsia-100 border-2 border-fuchsia-500 rounded-full hover:scale-[1.03] hover:bg-fuchsia-200 transition-all duration-300 placeholder-zinc-500",
  desktopSubscribeButton:
    "absolute right-2 xl:px-4 py-3 top-2.5 bg-linear-to-r from-fuchsia-400 to-fuchsia-800 cursor-pointer text-white px-6 py-2 rounded-full cursor-pointer transition-all duration-300 transform flex items-center shadow-lg hover:scale-[1.03] active:scale-85",
  desktopButtonIcon: "w-4 h-4 ",
  desktopButtonText: "font-semibold",

  // Social links
  socialContainer: "flex gap-3 justify-center lg:justify-start mt-6",
  socialLink: "relative group",
  socialIconBackground:
    "absolute  inset-0  rounded-full transform scale-0 group-hover:scale-110 transition-transform duration-300 hidden lg:block",
  socialIcon:
    "w-10 h-10  md:w-11 md:h-11 lg:w-12 lg:h-12 p-3.5 text-fuchsia-600 cursor-pointer transform hover:scale-110 hover:rotate-6 transition-all duration-300 relative z-10 bg-fuchsia-100 hover:bg-fuchsia-200 rounded-2xl shadow-lg border-2 border-fuchsia-400",

  // Social icon colors
  facebookColor: "hover:text-blue-600",
  twitterColor: "hover:text-zinc-900",
  instagramColor: "hover:text-pink-600",
  linkedinColor: "hover:text-blue-700",
  youtubeColor: "hover:text-rose-600",

  // Bottom section
  bottomSection:
    "flex flex-col md:flex-row justify-center lg:justify-between items-center gap-4 md:gap-6 border-t border-fuchsia-500 pt-4",
  copyright:
    " animate-pulse font-extrabold bg-gradient-to-tr from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent text-sm md:text-base flex items-center gap-2",
  designerText:
    "text-zinc-900 text-sm md:text-base font-medium flex items-center gap-2",
  designerLink:
    "font-bold text-zinc-800 hover:text-purple-700 hover:scale-[1.02] transition-transform duration-300 active:scale-85 transition-colors duration-300",

  // Animation keyframes for floating icons (to be added via style tag)
  animationStyles: `
    @keyframes float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }
  `,
};

// Add to existing dummyStyles.js

export const homeDoctorsStyles = {
  // Section container
  section: "py-10 bg-black/5 backdrop-blur-[2px]",
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",

  // Heade1
  header: "text-center mb-10",
  title: "text-4xl md:text-5xl font-serif italic text-zinc-900",
  titleSpan: "font-semibold",
  subtitle:
    "mt-2 animate__animated animate__fadeInLeft text-lg text-zinc-700 leading-relaxed font-medium tracking-wide max-w-2xl mx-auto",

  // Error/Retry
  errorContainer: "text-center mb-6",
  errorText: "text-sm text-rose-700 mb-2",
  retryButton: "px-4 py-2 rounded-full bg-emerald-600 text-white",

  // Loading skeleton
  skeletonGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8",
  skeletonCard:
    "animate-pulse bg-black/15 backdrop-blur-[2px]  rounded-3xl shadow-md p-4 h-72",
  skeletonImage: "bg-fuchsia-100 rounded-lg h-40 mb-4",
  skeletonText1: "h-5 bg-fuchsia-100 rounded w-3/4 mb-2",
  skeletonText2: "h-4 bg-fuchsia-100 rounded w-1/2 mb-3",
  skeletonButton: "h-8 w-full bg-fuchsia-200 rounded",

  // Doctors grid
  doctorsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8",

  // Doctor card
  article:
    "animate__animated animate__zoomInUp group relative bg-[rgba(233,217,250,1)] rounded-3xl cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card",
  // Image containers
  imageContainerAvailable:
    "relative h-60 sm:h-30 md:h-48 lg:h-52 overflow-hidden rounded-t-3xl",
  imageContainerUnavailable:
    "relative h-60 sm:h-30 md:h-48 lg:h-52 overflow-hidden rounded-t-4xl opacity-80 cursor-not-allowed",
  image:
    "w-full h-full  object-cover object-center transform transition-transform duration-500",
  unavailableBadge:
    "absolute top-3 left-3 bg-rose-50 text-rose-700 text-xs px-2 py-1 rounded-full shadow",

  // Card body
  cardBody: "p-3 sm:p-4 md:p-5 font-serif",
  doctorName:
    "text-base sm:text-lg md:text-sm lg:text-md xl:text-xl font-semibold text-zinc-800",
  specialization:
    "text-sm sm:text-sm md:text-sm text-fuchsia-900 font-medium mt-1",

  // Experience badge
  experienceContainer:
    "mt-3 flex items-center justify-between text-sm text-zinc-600",
  experienceBadge:
    "flex items-center gap-2 border border-fuchsia-500 bg-black/7 backdrop-blur-[3px] px-2 py-1 rounded-full text-xs sm:text-sm",

  // Buttons
  buttonContainer: "mt-3",
  buttonAvailable:
    "w-full inline-flex items-center justify-center gap-2 py-2.5 sm:py-3  transition-all duration-300 text-sm ",
  buttonUnavailable:
    "w-full inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-full font-medium bg-gray-300 text-gray-600 cursor-not-allowed text-sm",

  // Custom CSS
  customCSS: `
    /* keep your shadow look consistent */
    .shadow-md { box-shadow: 0 6px 18px rgba(14, 30, 37, 0.06); }
    .shadow-2xl { box-shadow: 0 18px 50px rgba(14, 30, 37, 0.12); }

    /* optional: slightly reduce spacing on very small devices for compactness */
    @media (max-width: 420px) {
      .max-w-7xl { padding-left: 12px; padding-right: 12px; }
    }
  `,
};

// Add to existing dummyStyles.js file

export const loginPageStyles = {
  // Main container
  mainContainer:
    "min-h-screen flex items-center justify-center bg-linear-to-br from-green-50 via-emerald-100 to-green-200 relative font-serif overflow-hidden",

  // Back button
  backButton:
    "absolute top-6 left-6 cursor-pointer flex items-center gap-2 text-green-800 font-semibold hover:text-green-600 transition-all duration-300",
  backButtonIcon: "w-5 h-5",

  // Login card
  loginCard:
    "relative z-10 bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl p-8 w-[90%] max-w-md border border-green-200 transition-all duration-500 hover:shadow-green-300/50",

  // Logo
  logoContainer: "flex justify-center mb-6",
  logo: "w-28 h-28 object-contain drop-shadow-lg",

  // Header
  title: "text-3xl font-bold text-center text-emerald-700 tracking-wide mb-2",
  subtitle: "text-center text-green-600 mb-6 text-sm",

  // Form
  form: "space-y-5",

  // Input fields
  input: "w-full px-5 py-3 rounded-full border border-green-300 bg-white/80",

  // Submit button
  submitButton:
    "w-full py-3 bg-linear-to-r from-emerald-400 to-green-600 text-white font-semibold rounded-full",

  // Toast styles (kept in component since they're inline)
  // These remain in the component as they're JS objects, not CSS classes

  // Responsive adjustments
  responsiveCard: "p-8 w-[90%] max-w-md",
};

// Add to dummyStyles.js if you want to extract toast styles too

export const toastStyles = {
  errorToast: {
    borderRadius: "12px",
    background: "#fff",
    color: "#14532d",
    border: "1px solid #86efac",
    boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
  },
  successToast: {
    borderRadius: "12px",
    background: "#ecfdf5",
    color: "#065f46",
    border: "1px solid #6ee7b7",
    boxShadow: "0 4px 15px rgba(16,185,129,0.3)",
    fontWeight: "600",
  },
};

// Navbar styles
export const navbarStyles = {
  // Main container
  navbarContainer:
    "sticky top-0 z-50 bg-white/30  backdrop-blur-md border-b border-fuchsia-700  transition-transform duration-500",
  navbarHidden: "-translate-y-full",
  navbarVisible: "translate-y-0",

  // Border animation
  navbarBorder: "navbar-border",

  // Content wrapper
  contentWrapper:
    "max-w-7xl font-[pacifico] md:px-2 mx-auto px-2 sm:px-6 lg:px-8",
  flexContainer: "flex items-center justify-between h-20",

  // Logo section
  logoLink: "flex items-center sm:-ml-4",
  logoContainer:
    "relative group w-20 h-20 sm:w-24 sm:h-24 lg:w-15 lg:h-15 xl:w-32 xl:h-32",
  logoImageWrapper:
    "relative flex items-center justify-center overflow-hidden p-2 mx-1 h-full w-full",
  logoImage:
    "w-14 h-14 sm:w-18 sm:h-18 lg:w-15 lg:h-15 xl:w-24 xl:h-24 md:w-20 md:h-20 object-contain",
  logoTextContainer: "block sm:block",
  logoTitle:
    "text-2xl md:text-2xl lg:text-2xl xl:text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-fuchsia-600 to-fuchsia-500 tracking-tight",
  logoSubtitle: "text-xs lg:text-xs text-zinc-700",

  // Desktop navigation
  desktopNav: "hidden lg:-mx-5 lg:flex items-center gap-2",
  navItemsContainer:
    " nav relative text-black flex items-center gap-2 bg-black/10 bg-transparent border border-fuchsia-700 p-1.5 rounded-full shadow-lg select-none",
  navItem:
    "nav-item px-5 md:px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
  navItemActive: "active",
  navItemInactive: "text-zinc-700 hover:text-fuchsia-400",

  // Right side
  rightContainer: "flex items-center gap-3 ",

  // Signed out buttons
  doctorAdminButton:
    "btn-add hidden lg:inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-transform duration-200",
  doctorAdminIcon: "w-4 h-4 inline-flex",
  doctorAdminText: "hidden lg:text-xs lg:whitespace-nowrap sm:inline-block",
  loginButton:
    "btn-login hidden lg:flex lg:text-sm items-center gap-2 bg-linear-to-r from-emerald-400 to-green-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-xl transition-all duration-300 cursor-default",
  loginIcon: "w-4 h-4",

  // Mobile toggle
  mobileToggle:
    "lg:hidden p-2.5 rounded-lg hover:bg-fuchsia-400 cursor-pointer hover:scale-[1.02] transition-transform duration-300 transition-colors",
  toggleIcon: "w-6 h-6 text-zinc-800",

  // Mobile menu
  mobileMenu:
    "mobile-menu lg:hidden pb-4 space-y-2 bg-transparent border-t border-fuchsia-500 pt-4",
  mobileMenuItem:
    "block px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300",
  mobileMenuItemActive: "bg-fuchsia-800 text-fuchsia-200",
  mobileMenuItemInactive:
    "text-zinc-800 hover:bg-fuchsia-700 hover:text-fuchsia-200",

  // Mobile signed out buttons
  mobileDoctorAdminButton:
    "w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-fuchsia-300 border border-fuchsia-500  text-sm font-semibold hover:bg-fuchsia-600 hover:text-white transition-all hover:scale-[1.02] ransition-transform duration-300",
  mobileLoginContainer: "w-full mt-3",
  mobileLoginButton:
    "w-full md:rounded-full flex items-center justify-center gap-2 bg-linear-to-r from-fuchsia-900 to-fuchsia-600 cursor-pointer text-white py-2.5 rounded-lg font-semibold hover:scale-[1.02] transition-transform duration-300 hover:from-fuchsia-600 hover:to-fuchsia-800 shadow-lg transition-all duration-300",
  // Animation styles (to be added via style tag)
  animationStyles: `
    @keyframes borderFlow {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }
    .navbar-border {
      height: 2px;
      background: linear-gradient(90deg, #10b981, #34d399, #059669, #10b981);
      background-size: 300% 100%;
      animation: borderFlow 6s ease infinite;
    }
    .nav-item {
      animation: slideIn 0.45s ease-out forwards;
      position: relative;
    }
    .nav-item.active {
      background: white !important;
      color: #412670 !important;
      box-shadow: 0 6px 18px rgba(5, 150, 105, 0.12);
    }
    .nav-item.active::after {
      content: "";
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 6px;
      height: 6px;
      background: #4c3078;
      border-radius: 9999px;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }
      50% {
        opacity: 0.5;
        transform: translateX(-50%) scale(1.25);
      }
    }
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    /* Add button styles */
    .btn-add {
      background-image: linear-gradient(white, white), linear-gradient(90deg, #10b981, #34d399, #059669);
      background-origin: padding-box, border-box;
      background-clip: padding-box, border-box;
      border: 2px solid transparent;
      border-radius: 9999px;
      box-shadow: 0 2px 8px rgba(16,185,129,0.06);
      transform: translateZ(0);
    }
    .btn-add:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 24px rgba(16,185,129,0.12);
    }
    .btn-login {
      animation: glow 2.2s ease-in-out infinite;
    }
    @keyframes glow {
      0%,
      100% {
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.22),
          0 4px 12px rgba(16, 185, 129, 0.12);
      }
      50% {
        box-shadow: 0 0 32px rgba(16, 185, 129, 0.36),
          0 6px 22px rgba(16, 185, 129, 0.18);
      }
    }
    @keyframes fadeIn {
      from {
        opacity: 0;
        height: 0;
      }
      to {
        opacity: 1;
        height: auto;
      }
    }
    .mobile-menu {
      animation: fadeIn 0.28s ease-out;
    }
  `,
};

// Add to existing dummyStyles.js

export const servicePageStyles = {
  // Page container
  pageContainer: "min-h-screen py-12 px-6 lg:px-20 font-serif",
  maxWidthContainer: "max-w-6xl mx-auto",

  // Header
  header: "mb-10 text-center",
  title: "text-4xl font-bold text-emerald-900",
  subtitle: "mt-2 text-zinc-700 animate__animated animate__fadeInRight",

  // Error/Retry
  errorContainer: "text-center mb-6",
  errorText: "text-sm text-rose-600 mb-2",
  retryButton: "px-4 py-2 rounded-full bg-emerald-600 text-white",

  // Loading skeleton
  skeletonGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-8",
  skeletonCard:
    "animate-pulse bg-fuchsia-200 backdrop-blur-md group rounded-2xl overflow-hidden  shadow-xl p-4",
  skeletonImage: "w-full h-48 bg-black/12 backdrop-blur-md rounded mb-4",
  skeletonText1: "h-5 bg-black/12 backdrop-blur-md rounded w-3/4 mb-2",
  skeletonText2: "h-4 bg-black/12 backdrop-blur-md rounded w-1/2 mb-4",
  skeletonButton: "h-10 bg-black/12 backdrop-blur-md rounded w-full",

  // Services grid
  servicesGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-8",

  // Empty state
  emptyState:
    "col-span-full text-center py-10 text-zinc-700 font-medium text-base",
};

export const serviceCardStyles = {
  // Card container
  card: "group rounded-3xl  shadow-xl  animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-2 overflow-hidden animate-conic-card backdrop-blur-md",

  // Image container
  imageContainer:
    "w-full overflow-hidden bg-black/5 flex items-center justify-center",

  // Images
  picture: "w-full",
  responsiveImage:
    "w-full h-40 sm:h-48 md:h-56 lg:h-60 object-cover object-center transform group-hover:scale-105 transition-transform duration-500",
  fallbackImage:
    "w-full h-60 sm:h-48 md:h-56 lg:h-60 object-cover object-center transform transition-transform duration-500",

  // Content
  content: "p-5 text-center",
  serviceName:
    "text-lg md:text-sm whitespace-nowrap font-semibold font-serif text-zinc-900",

  // Buttons
  buttonContainer: "mt-4",
  buttonAvailable:
    "inline-flex items-center justify-center gap-2 px-5 py-2 w-full rounded-full bg-emerald-500 text-white font-medium",
  buttonUnavailable:
    "px-5 py-2 w-full flex items-center justify-center gap-2 rounded-full bg-gray-200 text-gray-500 cursor-not-allowed border",
};

// Testimonial styles
export const testimonialStyles = {
  // Main container
  container:
    "min-h-[70vh] bg-black/4 backdrop-blur-[3px] py-10 px-4 relative overflow-hidden",

  // Header
  headerContainer: "max-w-6xl font-serif mx-auto text-center mb-8 sm:mb-12",
  title:
    "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-br from-blue-600 to-green-600 mb-3",
  subtitle:
    " animate__animated animate__fadeInLeft text-lg leading-relaxed font-medium tracking-wide sm:text-base text-zinc-700 max-w-3xl mx-auto",

  // Testimonial grid
  grid: "  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch",

  // Column container
  columnContainer:
    "animate__animated animate__zoomInUp relative bg-black/15 backdrop-blur-[4px]  font-serif border-2 rounded-2xl overflow-hidden  backdrop-blur-sm",
  leftColumnBorder: "border-fuchsia-500",
  rightColumnBorder: "border-indigo-500",

  // Column header
  columnHeader:
    "py-2 font-semibold text-md sm:text-lg rounded-t-2xl text-center",
  leftColumnHeader: "bg-fuchsia-200 text-zinc-800",
  rightColumnHeader: "bg-indigo-200  text-zinc-800",

  // Scroll container
  scrollContainer:
    "h-56 sm:h-72 md:h-[360px] lg:h-[400px] overflow-y-hidden no-scrollbar p-3 sm:p-4",

  // Testimonial card
  testimonialCard:
    "bg-fuchsia-100 font-[pacifico] rounded-xl shadow-lg p-4 sm:p-5 mb-4 transition-transform duration-300 border-l-4 w-full max-w-xl mx-auto",
  leftCardBorder:
    "border-fuchsia-500 hover:bg-fuchsia-200 hover:shadow-fuchsia-800 cursor-pointer hover:scale-[1.03] transition-transform duration-300 ease-in-out",
  rightCardBorder:
    "border-indigo-500 hover:bg-indigo-50 hover:shadow-indigo-800 cursor-pointer hover:scale-[1.03] transition-transform duration-300 ease-in-out",

  // Card content
  cardContent: "flex items-start space-x-3 sm:space-x-4",
  avatar:
    "w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-full border border-zinc-400 shadow-sm",
  textContainer: "flex-1",
  nameRoleContainer: "flex items-center justify-between gap-3",
  name: "font-semibold text-sm sm:text-base",
  leftName: "text-fuchsia-900",
  rightName: "text-indigo-700",
  role: "text-xs sm:text-sm text-zinc-800",
  quote: "text-zinc-600 italic text-sm sm:text-base mt-2 leading-tight",

  // Stars
  starsContainer: "hidden sm:flex items-center gap-1",
  mobileStarsContainer: "flex sm:hidden mt-3",
  starContainer: "inline-block",
  star: "w-4 h-4 inline-block",
  activeStar: "text-yellow-600",
  inactiveStar: "text-zinc-500",

  // Animation styles (to be added via style tag)
  animationStyles: `
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    
    /* subtle responsive tweaks */
    @media (max-width: 640px) {
      .min-h-[70vh] { min-height: auto; }
    }
    
    /* Respect reduced motion */
    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; transition: none !important; }
    }
  `,
};

// Add to existing dummyStyles.js

export const serviceDetailStyles = {
  // Page container
  pageContainer:
    "min-h-screen font-serif bg-radial-[at_top] from-violet-300 via-black/15 to-purple-500/80 px-4 lg:px-12 pt-8 sm:pt-12 md:pt-8 lg:pt-0",

  // Navigation bar
  navBar: "backdrop-blur-lg top-0 z-20",
  navContainer: "max-w-6xl mx-auto h-16 flex items-center justify-between px-4",
  backButton:
    "inline-flex items-center gap-2 px-4 py-2 bg-white text-emerald-600 border border-emerald-200 rounded-full hover:bg-emerald-50",

  // Main grid layout
  mainGrid:
    "max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 mt-6",

  // Left column
  leftColumn: "space-y-8",

  // Image
  imageContainer:
    "w-full h-56 sm:h-70 md:h-94 lg:h-[65vh] xl:h-[70vh] rounded-3xl overflow-hidden shadow-2xl border border-black/25",
  image:
    "w-full h-full object-cover object-center transition-transform duration-500",

  // Details form
  detailsContainer:
    "p-6 rounded-3xl shadow-xl  animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg",
  detailsTitle:
    "text-lg font-semibold bg-linear-to-tl from-fuchsia-800 via-rose-800 to-fuchsia-600 bg-clip-text text-transparent flex items-center gap-2 mb-4",
  detailsGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4",

  // Input fields
  input:
    "px-4 py-3 rounded-full outline-none border border-fuchsia-600 bg-fuchsia-200 cursor-pointer hover:scale-[1.03] transition-transform duration-300 hover:bg-fuchsia-300 w-full",
  invalidInput:
    "px-4 py-3 rounded-full border border-rose-500 focus:ring-2 focus:ring-emerald-300 w-full",
  emailInput:
    "px-4 py-3 rounded-full outline-none border border-fuchsia-600 bg-fuchsia-200 cursor-pointer hover:scale-[1.03] transition-transform duration-300 hover:bg-fuchsia-300 w-full sm:col-span-2",

  // Payment method
  paymentLabel: "font-semibold text-zinc-800 block mb-2",
  paymentOptions: "inline-flex gap-2",
  paymentOption: (isSelected) =>
    `px-3 py-1 hover rounded-full cursor-pointer hover:scale-[1.05] transition-transform duration-300 border ${isSelected ? "bg-fuchsia-400 text-black border-fuchsia-600" : "bg-fuchsia-200 text-zinc-700 border-fuchsia-400 hover:bg-fuchsia-300"}`,
  paymentInput: "hidden",

  // Date selection
  dateSection: "mt-4",
  dateTitle: "text-xl font-semibold text-zinc-800 mb-2",
  dateScrollContainer: "overflow-x-auto -mx-2 px-2",
  dateButtonsContainer: "inline-flex gap-3 sm:flex sm:flex-wrap",
  dateButton: (isSelected) =>
    `px-5 py-2 rounded-full cursor-pointer border transition whitespace-nowrap min-w-[140px] sm:min-w-0 ${isSelected ? "bg-fuchsia-400 border-fuchsia-700 text-black" : "bg-fuchsia-300 text-zinc-700 border-fuchsia-500 hover:bg-fuchsia-400"}`,

  // Time selection
  timeSection: "mt-4",
  timeTitle: "text-xl font-semibold text-zinc-800 mb-2",
  timeScrollContainer: "overflow-x-auto -mx-2 px-2",
  timeButtonsContainer: "inline-flex gap-3 sm:flex sm:flex-wrap",
  timeButton: (isSelected) =>
    `px-5 py-2 rounded-full cursor-pointer border transition whitespace-nowrap min-w-[140px] sm:min-w-0 flex items-center gap-2 ${isSelected ? "bg-fuchsia-400 border-fuchsia-700 text-black" : "bg-fuchsia-300 text-zinc-700 border-fuchsia-500 hover:bg-fuchsia-400"}`,
  noSlotsMessage: "text-zinc-700/80 p-2",

  // Submit button
  errorMessage: "text-rose-600 mb-2",
  successMessage: "text-emerald-700 mb-2",
  submitButton: (isValid, isSubmitting) =>
    `w-full py-4 md:mb-8 rounded-full cursor-pointer text-lg font-semibold flex items-center justify-center gap-3 transition ${isValid && !isSubmitting ? "bg-linear-to-br from-emerald-500 to-green-500 text-white shadow-lg hover:opacity-90" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`,

  // Right column
  rightColumn:
    "rounded-3xl  animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg shadow-xl p-6 sm:p-8  h-fit",
  serviceName:
    "text-2xl lg:text-3xl xl:text-3xl md:text-2xl sm:text-4xl font-bold bg-linear-to-bl from-fuchsia-800 via-rose-800 to-fuchsia-600 bg-clip-text text-transparent",

  // About section
  aboutContainer:
    "mt-6 bg-fuchsia-100 p-5 rounded-xl border border-fuchsia-600",
  aboutTitle:
    "flex items-center gap-3 text-md md:text-xl lg:text-xl xl:text-xl font-semibold text-zinc-800",
  aboutText: "text-zinc-600 mt-2",

  // Price display
  priceContainer:
    "mt-6 rounded-full flex items-center gap-3 bg-fuchsia-100 w-fit px-5 py-3 border border-fuchsia-600",
  priceText: "font-bold text-xl text-rose-700",

  // Instructions
  instructionsContainer: "mt-8",
  instructionsTitle: "text-xl font-semibold text-zinc-800 mb-3",
  instructionsList: "list-disc pl-6 text-zinc-700 space-y-1",

  // Booking summary
  summaryContainer:
    "mt-8 bg-fuchsia-100 rounded-2xl p-5 border border-fuchsia-500",
  summaryTitle: "text-lg font-semibold text-zinc-900 mb-4",
  summaryContent: "space-y-2 text-zinc-800 text-sm sm:text-base",
  summaryItem: "",

  // Loading and error states
  loadingContainer: "min-h-screen flex items-center justify-center p-8",
  loadingCard: "bg-fuchsia-100 p-8 rounded-xl shadow-lg text-center",
  loadingTitle: "text-2xl font-semibold",
  loadingText: "mt-2 text-inc-700",
  backToServices:
    "inline-block mt-4 px-4 py-2 bg-fuchsia-600 text-black curdor-pointer hover:scale-[1.04] transition-transform duration-300 rounded-full",
};

// DoctorDetail styles
export const doctorDetailStyles = {
  // Main container
  pageContainer: "min-h-screen font-serif relative overflow-hidden",

  // Loading/Error states
  loadingContainer: "min-h-screen flex items-center justify-center",
  errorContainer: "min-h-screen flex items-center justify-center",
  errorContent: "text-center",
  errorText: "text-rose-600 mb-2",
  errorMessage: "text-zinc-700",
  backButton:
    "inline-flex items-center gap-2 mt-4 px-6 py-3 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-all",
  backButtonIcon: "size={20}",

  // Not found state
  notFoundContainer: "min-h-screen flex items-center justify-center",
  notFoundContent: "text-center",
  notFoundEmoji: "text-6xl mb-4",
  notFoundTitle: "text-2xl font-bold text-zinc-700",

  // Header
  headerContainer:
    "relative z-10 bg-black/5 backdrop-blur-lg border-b border-fuchsia-600 top-0",
  headerContent: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  headerFlex: "flex items-center justify-between h-16",
  headerBackButton:
    "inline-flex items-center gap-2 px-2 xl:px-4 lg:px-4 py-2 bg-white text-emerald-600 border border-emerald-200 rounded-full hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 shadow-sm hover:shadow-md",
  headerBackButtonIcon: "size={18}",
  headerBackButtonText: "font-medium",
  headerTitle:
    "text-sm md:text-2xl lg:text-xl xl:text-2xl whitespace-nowrap font-bold bg-linear-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent",
  headerRatingContainer:
    "flex items-center gap-2 px-2 py-2 bg-fuchsia-200 rounded-full shadow-sm border border-fuchsia-600",
  headerRatingIcon: "text-amber-500 fill-current",
  headerRatingText: "font-semibold text-zinc-800",

  // Main content wrapper
  mainContent:
    "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20 sm:pt-8 transition-all duration-700",
  visibleState: "opacity-100 translate-y-0",
  hiddenState: "opacity-0 translate-y-8",

  // Profile card
  profileCard:
    "animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg rounded-3xl mb-10",
  profileGrid:
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6 sm:p-8",

  // Left column (avatar)
  leftColumn: "lg:col-span-1 flex flex-col items-center space-y-6",
  avatarContainer: "relative",
  avatarGlow:
    "absolute -inset-2 sm:-inset-3 md:-inset-5 bg-linear-to-br from-fuchsia-300 to-fuchsia-400 rounded-full blur-lg opacity-60 animate-pulse",
  avatarImage:
    "relative w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full object-cover border-3 sm:border-6 md:border-6 border-fuchsia-200 shadow-2xl z-10 transition-transform duration-300",
  statsGrid:
    "grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-2 gap-4 w-full max-w-lg px-2",
  statBox:
    "text-center hover:scale-[1.03] p-3 sm:p-4 bg-fuchsia-100 rounded-2xl shadow-lg border border-fuchsia-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
  statIcon: "w-5 h-5 mx-auto mb-2",
  heartIcon: "text-rose-600",
  awardIcon: "text-amber-500",
  usersIcon: "text-indigo-700",
  statValue: "text-lg font-bold text-zinc-800",
  statLabel: "text-xs text-zinc-500",

  // Right column (doctor info)
  rightColumn: "lg:col-span-2 space-y-6",
  doctorName:
    "text-2xl md:text-2xl lg:text-3xl xl:text-3xl sm:text-4xl font-bold bg-linear-to-tr from-fuchsia-800 via-rose-600 to-fuchsia-600 bg-clip-text text-transparent",
  specializationBadge:
    "inline-flex items-center animate-pulse gap-2 px-4 py-2 bg-linear-to-br from-fuchsia-900 to-rose-500 text-white rounded-full text-sm font-semibold shadow-lg",
  badgeIcon: "w-4 h-4 text-amber-300",

  // Info grid
  infoGrid: "grid grid-cols-1 lg:grid-cols-2 md:grid-cols-1 gap-4",
  infoItem:
    "flex items-start gap-3 md:p-3 p-4 bg-fuchsia-100 rounded-full shadow-sm border border-fuchsia-600",
  infoIcon: "w-5 h-5 text-fuchsia-800 mt-1",
  infoLabel: "text-sm font-semibold text-zinc-800",
  infoValue: "text-zinc-600 font-medium",
  feeValue: "text-lg font-bold text-rose-700",

  // About section
  aboutContainer:
    "p-6 bg-fuchsia-100 rounded-2xl shadow-sm border border-fuchsia-600",
  aboutHeader: "flex items-center gap-2 mb-4",
  aboutIcon: "w-5 h-5 text-fuchsia-800",
  aboutTitle: "text-lg font-semibold text-zinc-800",
  aboutText: "text-zinc-700 leading-relaxed",

  // Appointment section
  appointmentContainer:
    " rounded-3xl mb-8 animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg",
  appointmentContent: "p-6 sm:p-8",
  appointmentHeader: "flex items-center gap-3 mb-6",
  appointmentIcon: "w-6 h-6 text-fuchsia-800",
  appointmentTitle:
    "text-md md:text-2xl font-bold bg-linear-to-tr from-fuchsia-800 via-rose-600 to-fuchsia-600 bg-clip-text text-transparent",

  // Appointment grid
  appointmentGrid: "grid grid-cols-1 lg:grid-cols-2 gap-6",

  // Date selection
  dateSection: "space-y-6",
  dateTitle:
    "text-lg md:text-xl font-semibold text-zinc-800 flex items-center gap-2",
  dateTitleIcon: "w-5 h-5 text-fuchsia-800",
  dateScrollContainer: "overflow-x-auto -mx-2 px-2",
  dateButtonsContainer:
    "inline-grid grid-flow-col auto-cols-max gap-3 sm:grid sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-3 md:grid-cols-7 lg:grid-cols-5 xl:grid-cols-6",
  dateButton:
    "p-2 sm:p-3 rounded-full  cursor-pointer border-2 transition-all whitespace-nowrap",
  dateButtonSelected:
    "bg-linear-to-br from-fuchsia-100 to-fuchsia-400 text-zinc-800 border-fuchsia-600 shadow-lg",
  dateButtonUnselected:
    "bg-fuchsia-100 text-zinc-700 border-fuchsia-400 hover:bg-fuchsia-200 ",
  dateContent: "text-center",
  dateWeekday: "text-xs sm:text-sm opacity-80",
  dateDay: "text-xl sm:text-2xl font-bold",
  dateMonth: "text-xs opacity-80",

  // Patient form
  patientForm:
    "bg-fuchsia-100 rounded-2xl p-6 border border-fuchsia-600 shadow-sm",
  patientFormTitle: "text-lg font-semibold text-zinc-800 mb-4",
  patientFormGrid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  formInput:
    "p-3 rounded-full outline-none cursor-pointer hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 border border-fuchsia-600 bg-fuchsia-200 w-full",
  emailInput:
    "p-3 rounded-full outline-none cursor-pointer hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 border border-fuchsia-600 bg-fuchsia-200 w-full md:col-span-2",
  formSelect:
    "p-3 rounded-full border border-fuchsia-600 bg-fuchsia-200 w-full",

  // Time slots
  timeSlotsSection: "space-y-6",
  timeSlotsTitle: "text-lg font-semibold text-zinc-800 flex items-center gap-2",
  timeSlotsIcon: "w-5 h-5 text-fuchsia-800",
  timeSlotsContainer:
    "flex gap-3 overflow-x-auto sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-3",
  noSlotsMessage: "text-zinc-600",
  timeSlotButton: "min-w-[140px] p-2 rounded-full border-2",
  timeSlotButtonSelected:
    "bg-linear-to-br from-fuchsia-100 to-fuchsia-400 text-zinc-800 border-fuchsia-600 font-bold cursor-pointer ",
  timeSlotButtonUnselected:
    "bg-fuchsia-100 text-zinc-600 border-fuchsia-400 hover:bg-fuchsia-200 cursor-pointer",
  timeSlotContent: "flex items-center justify-center gap-2",
  timeSlotIcon: "w-4 h-4",

  // Summary section
  summaryContainer:
    "bg-fuchsia-100 p-4 sm:p-6 rounded-2xl border border-fuchsia-600",
  summaryItem: "space-y-3 mb-4 sm:mb-6",
  summaryRow: "flex justify-between",
  summaryLabel: "text-md text-zinc-600",
  summaryValue: "font-semibold text-zinc-800 text-sm sm:text-base",
  feeDisplay: "font-bold text-rose-700",

  // Payment method
  paymentContainer: "mb-3 flex items-center gap-3",
  paymentLabel: "text-sm font-medium text-zinc-900",
  paymentOptions: "inline-flex gap-2",
  paymentOption: "px-3 py-1 rounded-full cursor-pointer border",
  paymentOptionSelected:
    "bg-linear-to-br from-fuchsia-100 to-fuchsia-400 text-zinc-800 border-fuchsia-600 font-bold cursor-pointer",
  paymentOptionUnselected:
    "bg-fuchsia-100 hover:bg-fuchsia-200 cursor-pointer text-zinc-600 border-fuchsia-400",
  paymentRadio: "hidden",

  // Booking button
  bookingButton:
    "w-full py-3 sm:py-4 px-4 rounded-full font-semibold text-sm cursor-pointer transition-all",
  bookingButtonEnabled:
    "bg-linear-to-r from-fuchsia-500 to-fuchsia-300 text-zinc-700",
  bookingButtonDisabled: "bg-zinc-500 text-zinc-700",
  bookingButtonContent: "flex items-center justify-center gap-3",
  bookingIcon: "w-5 h-5",

  // Toast container
  toastContainer: "ToastContainer",
};

export const navbarStylesDr = {
  // Main navbar
  navContainer:
    "fixed top-3 left-1/2 -translate-x-1/2 z-50 w-full md:max-w-4xl lg:max-w-4xl px-3 py-0 rounded-full bg-white/30  backdrop-blur-md border border-fuchsia-600 shadow-2xl flex items-center justify-between gap-3 font-serif transition-all duration-300 hover:-translate-y-0.5",

  // Left brand section
  leftBrand: "flex items-center gap-3",
  logoContainer:
    "w-17 h-17 flex items-center justify-center rounded-full transform transition-all duration-300 hover:rotate-1 overflow-hidden",
  logoImage: "w-full h-full object-contain p-1",
  brandTextContainer: "md:block",
  brandTitle:
    "text-2xl bg-gradient-to-tr from-purple-950 to-rose-500 bg-clip-text text-transparent font-semibold tracking-wide",
  brandSubtitle: "text-xs text-zinc-700",

  // Desktop menu
  desktopMenu: "hidden lg:flex flex-1 justify-center",
  desktopMenuItems: "flex items-center gap-7 px-4",

  // Link styles
  baseLink:
    "relative flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 transform",
  activeLink:
    "bg-emerald-600 text-white shadow-lg scale-105 ring-2 ring-emerald-200",
  inactiveLink:
    "text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900 hover:-translate-y-0.5 hover:shadow",

  // Link content
  linkContent: "relative flex items-center gap-2",
  linkIcon: "opacity-90",
  linkText: "text-[13px]",

  // Right side actions
  rightActions: "flex items-center mr-6 gap-3",

  // Logout button (desktop)
  logoutButtonDesktop:
    "hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-white text-emerald-700 border border-emerald-200 shadow-sm text-sm font-semibold transition-all duration-200 transform hover:scale-105 hover:-translate-y-0.5",

  // Hamburger menu buttons
  hamburgerButtonMd:
    "md:hidden p-2 rounded-md hover:bg-fuchsia-500 hover:scale-[1.03] transition-transform duration-300 cursor-pointer transition-colors",
  hamburgerButtonLg:
    "hidden  md:flex lg:hidden p-2 rounded-md hover:bg-fuchsia-500 hover:scale-[1.03] transition-transform duration-300 cursor-pointer transition-colors",

  // Mobile/tablet menu
  mobileMenuContainer: (isOpen) =>
    `lg:hidden hover:scale-[1.03] transition-transform duration-300 fixed top-30 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-fuchsia-200 backdrop-blur-md border border-fuchsia-600 rounded-2xl shadow-lg transform origin-top transition-all duration-200 ${isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 -translate-y-2 pointer-events-none"}`,

  mobileMenuContent: "flex flex-col p-3 gap-2",

  // Mobile nav links
  mobileBaseLink:
    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
  mobileActiveLink: "bg-fuchsia-400 text-white",
  mobileInactiveLink:
    "text-zinc-800 hover:bg-fuchsia-500 hover:text-white hover:scale-[1.03] transition-transform duration-300",

  // Mobile logout button
  mobileLogoutButton:
    "mt-2 px-4 py-2 rounded-full text-center bg-fuchsia-700 cursor-pointer hover:bg-fuchsia-900  hover:scale-[1.03] transition-transform duration-300 text-white font-semibold text-sm shadow-sm transition-transform duration-150 hover:scale-105 w-full",
  mobileLogoutContent: "flex items-center justify-center gap-2",

  // Spacer
  spacer: "h-20 lg:h-20",

  // Icon sizes
  iconSmall: "size={16}",
  iconMedium: "size={19}",
  iconLarge: "size={20}",
};

// ListPage styles
export const listPageStyles = {
  // Main container
  pageContainer: "min-h-screen  pt-20 md:pt-25 lg:pt-25 font-serif p-4 sm:p-6",

  // Content wrapper
  contentWrapper: "max-w-7xl mx-auto",

  // Header section
  headerContainer:
    "mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
  headerTitle:
    "text-xl sm:text-xl pt-5 md:pt-0 lg:pt-0 xl:pt-0 font-extrabold bg-gradient-to-br from-fuchsia-900 via-purple-700 to-rose-500 bg-clip-text text-transparent",
  headerSubtitle: "text-xs sm:text-sm text-zinc-700",

  // Search and filter section
  searchFilterContainer:
    "flex flex-col pt-10 md:pt-0 sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto",
  searchContainer: "relative w-full sm:w-auto",
  searchIconContainer:
    "absolute inset-y-0 z-10 left-3 flex items-center pointer-events-none text-fuchsia-700",
  searchIcon: "w-4 h-5",
  searchInput:
    "pl-10 pr-10 w-full sm:w-64 md:w-80 lg:w-96 py-2 rounded-full border border-fuchsia-600 bg-fuchsia-200 text-zinc-800 hover:bg-fuchsia-300 hover:scale-[1.04] transition-transform duration-300 outline-none",
  clearSearchButton:
    "absolute right-2 top-1/2 -translate-y-1/2 text-zinc-700 hover:text-zinc-900 hover:scale-[1.06] transition-transform duration-300 cursor-pointer p-1 rounded-full",
  clearSearchIcon: "w-5 h-5",
  statusFilter:
    "text-sm px-3 py-2.5 rounded-full outline-none cursor-pointer border border-fuchsia-600 bg-fuchsia-200 hover:bg-fuchsia-300 hover:scale-[1.06] transition-transform duration-300 w-full sm:w-auto",

  // Loading and error states
  loadingContainer: "text-center py-8 text-zinc-700",
  errorContainer: "text-center py-8 text-rose-600",

  // Appointments grid
  appointmentsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start",

  // Appointment card
  appointmentCard:
    "rounded-3xl p-4 animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg transition flex flex-col justify-between self-start",

  // Card header
  cardHeader: "flex flex-col sm:flex-row items-start sm:items-center gap-3",
  cardAvatar:
    "w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden bg-fuchsia-100 border border-fuchsia-600 flex items-center justify-center",
  cardAvatarImage: "w-full h-full object-cover",
  cardAvatarFallback: "text-zinc-700 font-bold",
  cardContent: "flex-1 min-w-0",
  cardPatientName: "text-sm md:text-lg font-bold text-zinc-900 truncate",
  cardPatientInfo: "text-xs md:text-sm text-fuchsia-500 mt-1",
  cardDoctorInfo: "mt-2 text-sm text-zinc-700 truncate",
  cardDoctorName: "font-semibold text-zinc-900",
  cardSpeciality: "text-sm text-fuchsia-500 font-medium truncate",

  // Date and time section
  dateTimeSection: "mt-4 flex flex-col items-start gap-3",
  dateTimeContainer:
    "text-md md:text-lg text-zinc-800 font-bold flex items-center gap-2 w-full",
  calendarIcon: "w-4 h-4",
  dateText: "whitespace-nowrap truncate",
  feeText: "text-sm text-rose-700 font-semibold",

  // Contact and status section
  contactStatusSection: "mt-4 flex flex-col items-start gap-3",
  phoneContainer: "text-sm text-zinc-700 flex items-center gap-2",
  phoneIcon: "w-4 h-4 text-fuchsia-800",
  phoneNumber: "truncate",
  statusContainer: "flex items-center gap-2 w-full mt-2 justify-start",

  // Status badge
  statusBadgeBase: "px-3 py-1 rounded-full text-xs font-semibold",
  statusBadgeComplete:
    "bg-emerald-100 text-emerald-800 border border-emerald-200",
  statusBadgeCancelled: "bg-rose-100 text-rose-800 border border-rose-200",
  statusBadgeConfirmed:
    "bg-emerald-200 text-emerald-900 border border-emerald-300 ",
  statusBadgeRescheduled:
    "bg-indigo-100 text-indigo-900 border border-indigo-200",
  statusBadgePending:
    "bg-yellow-100 text-amber-800 border border-amber-200 animate-pulse",

  // Status select
  statusSelect:
    "text-sm px-3 py-1 cursor-pointer rounded-full border focus:outline-none transition",
  statusSelectEnabled:
    "bg-fuchsia-100 text-zinc-800 border-fuchsia-600 hover:bg-fuchsia-300 hover:shadow-sm",
  statusSelectDisabled:
    "bg-zinc-100 text-zinc-500 border-zinc-400 cursor-not-allowed border-gray-200",

  // Reschedule button container
  rescheduleContainer: "mt-4",
  rescheduleButton: "text-sm px-3 py-1 rounded-full border transition",
  rescheduleButtonEnabled:
    "bg-fuchsia-100 text-zinc-800 border-fuchsia-600 hover:bg-fuchsia-300 cursor-pointer hover:scale-[1.04] transition-transform duration-300",
  rescheduleButtonDisabled:
    "bg-zinc-100 text-zinc-500 border-zinc-400 cursor-not-allowed",

  // Reschedule form
  rescheduleForm: "flex flex-col md:flex-col items-end gap-2 w-full",
  dateInput:
    "text-sm px-3 py-2 rounded-full border border-emerald-200 bg-white w-full md:w-40",
  timeInput:
    "text-sm px-3 py-2 rounded-full border border-emerald-200 bg-white w-full md:w-36",
  rescheduleButtons: "flex gap-2",
  saveButton:
    "text-sm px-3 py-2 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition",
  cancelButton:
    "text-sm px-3 py-2 rounded-full border border-emerald-200 bg-white text-emerald-800 hover:shadow-sm transition",
};

// Add to existing dummyStyles.js

export const editProfilePageStyles = {
  // Page container
  pageContainer: "min-h-screen font-serif p-4 sm:p-5 md:p-6",
  maxWidthContainer: "max-w-6xl pt-8 md:pt-10 mx-auto relative",

  // Loading states
  loadingContainer: "min-h-screen flex items-center justify-center",
  loadingSpinner:
    "w-12 h-12 border-4 border-zinc-700 border-t-transparent rounded-full animate-spin mx-auto mb-4",
  loadingText: "text-zinc-600",
  errorText: "text-rose-600",

  // Toast notifications
  toastContainer:
    "fixed top-3 right-2 sm:right-4 z-50 space-y-3 max-w-xs sm:max-w-sm",
  toastBase:
    "transform transition-all duration-300 ease-out rounded-r-lg shadow-lg p-3 sm:p-4 flex items-start gap-3 animate-slideIn",
  toastSuccess:
    "bg-linear-to-r from-emerald-50 to-emerald-100 border-l-4 border-emerald-500",
  toastError:
    "bg-linear-to-r from-rose-50 to-rose-100 border-l-4 border-rose-500",
  toastInfo:
    "bg-linear-to-r from-blue-50 to-blue-100 border-l-4 border-blue-500",
  toastIcon: "w-5 h-5 mt-0.5",
  toastSuccessIcon: "text-emerald-600",
  toastErrorIcon: "text-rose-600",
  toastText: "text-sm font-medium text-zinc-800",

  // Main card
  mainCard:
    "animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden ",
  headerBackground:
    "relative h-24 sm:h-28 md:h-32 bg-linear-to-br from-fuchsia-500 to-fuchsia-800",

  // Profile image
  imageContainer:
    "absolute -bottom-16 left-1/2 transform -translate-x-1/2 md:left-8 md:transform-none",
  imageWrapper: "relative group",
  profileImage:
    "relative w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 md:ml-23 rounded-full object-cover border-4 border-fuchsia-50 shadow-2xl",
  imageEditButton: (editing) =>
    `absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg cursor-pointer transition-transform ${!editing && "cursor-not-allowed"}`,
  imageEditIcon: (editing) =>
    `w-6 h-6 ${editing ? "text-fuchsia-800" : "text-zinc-500"}`,
  imageInput: "hidden",

  // Profile content
  profileContent: "pt-20 pb-8 px-4 sm:px-6 md:px-8",
  profileHeader:
    "flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8",
  profileInfo: "flex-1 min-w-0",
  profileName:
    "text-2xl sm:text-3xl md:text-4xl font-bold  bg-gradient-to-bl from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent truncate",
  profileSubtitle:
    "text-sm sm:text-lg text-zinc-900 mt-2 flex items-center gap-2",
  subtitleIcon: "w-4 h-4",

  // Stats container
  statsContainer: "mt-4 flex flex-wrap items-center gap-3",
  statItem:
    "flex items-center gap-3 bg-fuchsia-100 px-3 py-2 rounded-full border border-fuchsia-600 shadow-sm text-sm sm:text-base",
  ratingStatItem:
    "flex items-center gap-3 bg-linear-to-r from-amber-50 to-amber-200 px-3 py-2 rounded-full border border-amber-500 text-sm sm:text-base",
  feeStatItem:
    "flex items-center gap-1 bg-linear-to-r from-fuchsia-100 to-fuchsia-200 px-3 py-2 rounded-full border border-fuchsia-600",
  statIcon: "w-5 h-5",
  statEmeraldIcon: "text-fuchsia-700",
  statAmberIcon: (field) => {
    if (field === "star") return "w-5 h-5 text-amber-600 fill-amber-500";
    return "w-4 h-4 text-zinc-900";
  },
  statLabel: "text-xs text-zinc-800 font-medium",
  statAmberLabel: "text-xs text-amber-700 font-medium",
  statValue: "text-sm font-semibold text-zinc-900 truncate",
  statAmberValue: "text-sm font-bold text-red-700",
  statInput: "w-20 rounded-full border px-2 py-1 text-sm focus:outline-none",
  statPatientsInput:
    "w-24 rounded-full border px-2 py-1 text-sm focus:outline-none",

  // Action buttons
  actionButtons: "flex flex-col sm:flex-row items-center gap-3",
  availabilityToggle: (isAvailable) =>
    `flex items-center active:scale-85 gap-3 px-4 sm:px-5 py-2 rounded-full cursor-pointer border-2 shadow-sm transition-all duration-300 ${isAvailable ? "bg-linear-to-r from-fuchsia-100 to-fuchsia-200 border-fuchsia-600 hover:shadow-fuchsia-500" : "bg-linear-to-r from-gray-50 to-zinc-200 border-gray-400 hover:shadow-gray-200"} hover:shadow-lg w-full sm:w-auto`,
  toggleTrack: (isAvailable) =>
    `relative w-10 h-5 rounded-full transition-colors ${isAvailable ? "bg-fuchsia-600" : "bg-zinc-500"}`,
  toggleThumb: (isAvailable) =>
    `absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${isAvailable ? "left-6" : "left-0.5"}`,
  toggleText: (isAvailable) =>
    `font-medium ${isAvailable ? "text-zinc-800" : "text-zinc-600"}`,

  editButton:
    "group relative overflow-hidden bg-linear-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-5 py-2 rounded-full cursor-pointer shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] w-full sm:w-auto",
  editButtonContent: "relative flex items-center gap-2",

  // Form sections
  formSection: "mb-8",
  sectionTitle:
    "text-xl sm:text-2xl font-bold  bg-gradient-to-b from-fuchsia-900 via-purple-700 to-rose-600 bg-clip-text text-transparent mb-6 flex items-center gap-2",
  sectionIconContainer:
    "w-8 h-8 animate-pulse rounded-full bg-fuchsia-100 flex items-center justify-center",
  sectionIcon: "w-5 h-5 text-fuchsia-800",

  // Field grid
  fieldGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6",
  fieldGroup: "group",
  fieldHeader: "flex items-center gap-3 mb-2",
  fieldIconContainer: (editing) =>
    `p-2 animate-pulse rounded-full ${editing ? "bg-fuchsia-100 text-fuchsia-900" : "bg-zinc-100 text-zinc-600"}`,
  fieldIcon: "w-5 h-5",
  fieldLabel: "text-sm font-bold text-zinc-900",

  // Input fields
  inputBase: (editing) =>
    `w-full rounded-full border-2 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base transition-all duration-200 ${editing ? " outline-none border-fuchsia-600 bg-fuchsia-200 hover:bg-fuchsia-300 hover:scale-[1.04] transition-transform duration-300 " : "border-gray-200 bg-fuchsia-100 text-zinc-600 cursor-not-allowed"}`,

  // About textarea
  aboutTextarea: (editing) =>
    `w-full rounded-xl border-1 px-4 py-3 text-sm sm:text-base transition-all duration-200 ${editing ? "outline-none border-fuchsia-600 bg-fuchsia-200 hover:bg-fuchsia-300 hover:scale-[1.04] transition-transform duration-300 " : "border-gray-200 bg-fuchsia-100 text-zinc-600 cursor-not-allowed"}`,
  aboutCharCount: "absolute bottom-3 right-3 text-xs text-gray-400",

  // Schedule section
  scheduleHeader:
    "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",
  emptySchedule:
    "text-center py-10 rounded-2xl border-2 border-dashed border-red-500 bg-fuchsia-200",
  emptyScheduleIcon: "w-12 h-12 text-fuchsia-700 mx-auto mb-3",
  emptyScheduleText: "text-zinc-800 font-medium",
  emptyScheduleSubtext: "text-sm text-zinc-600 mt-1",

  // Schedule grid
  scheduleGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5",

  // Date card
  dateCard:
    "group relative bg-linear-to-br from-fuchsia-200 to-fuchsia-100 p-4 sm:p-5 rounded-2xl border border-fuchsia-600 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2",
  dateHeader:
    "flex items-center justify-between mb-3 pb-3 border-b border-fuchsia-600",
  dateIconContainer: "p-2 rounded-full bg-fuchsia-100",
  dateIcon: "w-5 h-5 text-fuchsia-800",
  dateTitle: "font-bold text-base sm:text-lg text-zinc-900",
  dateSubtitle: "text-xs sm:text-sm text-zinc-600",
  dateSlotCount:
    "text-xs font-medium px-3 py-1 rounded-full bg-fuchsia-100 text-zinc-900",
  dateDeleteButton: (editing) =>
    `p-2 rounded-full cursor-pointer transition-colors ${editing ? "hover:bg-rose-50 text-rose-500 hover:text-rose-700" : "text-gray-400 cursor-not-allowed"}`,
  dateDeleteIcon: "w-4 h-4",

  // Time slots
  timeSlotContainer: "space-y-3",
  timeSlotItem:
    "flex items-center justify-between bg-fuchsia-100 px-3 py-2 rounded-full border border-fuchsia-600 hover:border-fuchsia-800 hover:bg-fuchsia-300 transition-colors",
  timeSlotIcon: "w-4 h-4 text-fuchsia-800",
  timeSlotText: "font-medium text-zinc-800 text-sm sm:text-base",
  timeSlotDeleteButton: (editing) =>
    `p-1.5 rounded-full cursor-pointer transition-colors ${editing ? "hover:bg-rose-50 text-rose-500 hover:text-rose-700" : "text-gray-400 cursor-not-allowed"}`,
  timeSlotDeleteIcon: "w-4 h-4",

  // Add time slot
  addSlotContainer: "pt-3 border-t border-fuchsia-600",
  addSlotInput:
    "flex-1 rounded-full px-3 py-2 text-sm border border-fuchsia-600 bg-fuchsia-100 hover:bg-fuchsia-300 outline-none cursor-pointer",
  addSlotButton:
    "p-2 rounded-full cursor-pointer bg-fuchsia-200 text-fuchsia-800 hover:bg-fuchsia-300 transition-colors",
  addSlotIcon: "w-4 h-4",

  // Save message
  saveMessage: (type) =>
    `px-4 py-2 rounded-lg ${type === "saving" ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`,

  // Actions section
  actionsSection:
    "flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-fuchsia-600",
  actionsText: "text-sm text-zinc-600",
  actionsButtons:
    "flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto",
  resetButton:
    "px-5 py-2 rounded-full active:scale-85 cursor-pointer  hover:scale-[1.04] transition-transform duration-300 bg-fuchsia-200 border-2 border-fuchsia-600 text-zinc-900 hover:bg-fuchsia-300 hover:border-fuchsia-800 transition-all duration-200 font-medium w-full sm:w-auto text-center",
  saveButton:
    "group relative overflow-hidden bg-linear-to-r from-fuchsia-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-6 py-3 rounded-full cursor-pointer shadow-lg transition-all duration-300 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto text-center",
  saveButtonContent: "relative flex items-center gap-2 justify-center",
  saveSpinner:
    "w-4 h-4 border-2 border-fuchsia-100 border-t-transparent rounded-full animate-spin",

  // AddDate component styles
  addDateContainer: "flex items-center gap-2",
  addDateInput:
    "rounded-xl px-3 py-2 outline-none border-2 border-fuchsia-600 bg-fuchsia-200 hover:scale-[1.02] transition-transform duration-300 cursor-pointer hover:bg-fuchsia-300   text-sm sm:text-base",
  addDateButton:
    "flex hover:scale-[1.04] transition-transform duration-300 items-center gap-2 bg-linear-to-tr from-fuchsia-700 to-fuchsia-400 hover:from-fuchsia-800 hover:to-fuchsia-600 text-white cursor-pointer active:scale-85 px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm sm:text-base",
  addDateIcon: "w-4 h-4",

  // Custom animations
  customCSS: `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    .animate-slideIn { animation: slideIn 0.3s ease-out forwards; }
  `,
};

// DashboardPage styles
export const dashboardStyles = {
  // Main container
  pageContainer: "min-h-screen font-serif pt-16 lg:pt-20 md:pt-15 p-4 sm:p-6",

  // Content wrapper
  contentWrapper: "max-w-7xl mx-auto",

  // Header section
  headerContainer:
    "mb-6  flex flex-col sm:flex-row sm:items-center justify-between gap-4",
  headerTitle:
    "text-2xl pt-10 xl:pt-0 uppercase lg:pt-0 sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-fuchsia-900 via-purple-600 to-rose-600 bg-clip-text text-transparent",
  headerSubtitle: "text-sm sm:text-base text-zinc-700",
  headerInfo: "text-sm text-zinc-800",
  refreshButton:
    "text-sm px-3 py-1 rounded-full bg-fuchsia-200 text-zinc-700 border border-fuchsia-600 cursor-pointer hover:bg-fuchsia-300 hover:scale-[1.04] transition-transform duration-300 active:scale-85",

  // Stats grid
  statsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8",

  // Stat card
  statCard:
    "rounded-full p-4  border border-black shadow-sm hover:shadow-md transition-all",
  statContent: "flex items-center justify-between gap-4",
  statTextContainer: "flex-1",
  statTitle: "text-sm font-semibold text-white",
  statValue:
    "mt-2 text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight",
  statIconContainer: "p-3 rounded-full bg-white shadow-md",
  statIcon: "w-6 h-6 text-red-950",

  // Stat card accent colors
  accentTopEmerald: "from-emerald-200 to-emerald-300",
  accentTopAmber: "from-amber-100 to-amber-200",
  accentTopEmeraldLight: "from-emerald-100 to-emerald-200",
  accentTopRose: "from-rose-100 to-rose-200",
  accentBottomEmerald: "border-emerald-200",
  accentBottomAmber: "border-amber-200",
  accentBottomRose: "border-rose-200",

  // Appointments container
  appointmentsContainer:
    "bg-black/10 backdrop-blur-sm rounded-2xl p-4 border border-fuchsia-600 shadow-sm",
  appointmentsHeader: "flex items-center justify-between mb-4",
  appointmentsTitle: "text-lg sm:text-xl font-semibold text-zinc-800",
  appointmentsTotal:
    "text-sm sm:text-base text-zinc-700 flex items-center gap-2",
  totalIcon: "w-4 h-4",

  // Cards grid
  cardsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start",

  // Appointment card
  appointmentCard:
    " p-4  flex flex-col justify-between gap-4 rounded-3xl animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg transition self-start",
  cardHeader: "flex items-start gap-3",
  cardAvatar:
    "w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden bg-fuchsia-50 border border-fuchsia-500 flex items-center justify-center",
  cardAvatarImage: "w-full h-full object-cover",
  cardAvatarFallback: "text-fuchsia-500 font-bold",
  cardContent: "flex-1",
  cardPatientName: "text-base sm:text-lg font-bold text-zinc-900",
  cardPatientInfo: "text-xs sm:text-sm text-fuchsia-600 mt-1",
  cardDoctorInfo: "mt-2 text-sm sm:text-sm text-zinc-900",
  cardDoctorName: "font-semibold text-zinc-900",
  cardSpeciality: "text-xs sm:text-sm text-fuchsia-600 font-medium",
  cardPhoneContainer:
    "mt-2 text-xs sm:text-sm text-zinc-600 flex items-center gap-2",
  cardPhoneIcon: "w-4 h-4",

  // Date and time section
  dateTimeContainer: "flex items-center justify-between",
  dateText: "text-sm sm:text-lg font-bold text-zinc-800",
  timeText: "text-sm sm:text-base font-semibold text-zinc-800",

  // Card footer
  cardFooter: "flex flex-col items-end gap-2",
  feeText: "text-sm sm:text-base text-rose-700 font-medium",
  statusContainer: "flex items-center gap-2",

  // Show more button
  showMoreContainer: "mt-4 flex justify-center",
  showMoreButton:
    "px-4 py-2 rounded-full bg-gradient-to-tr from-fuchsia-900 via-purple-600 to-rose-600  text-black  text-sm font-semibold hover:scale-[1.05] transition-transform duration-300 active:scale-85 hover:text-white hover:bg-gradient-to-br from-fuchsia-600 via-purple-800 to-rose-600  transition",

  // Status badge (reusing listPageStyles but adding here for completeness)
  statusBadgeBase: "px-3 py-1 rounded-full text-xs font-semibold",
  statusBadgeComplete:
    "bg-emerald-100 text-emerald-800 border border-emerald-200",
  statusBadgeCancelled: "bg-rose-100 text-rose-800 border border-rose-200",
  statusBadgeConfirmed:
    "bg-emerald-200 text-emerald-900 border border-fuchsua-600",
  statusBadgeRescheduled:
    "bg-indigo-100 text-indigo-900 border border-indigo-200",
  statusBadgePending:
    "bg-yellow-100 text-amber-800 border border-amber-200 animate-pulse",

  // Status select
  statusSelect:
    "text-xs sm:text-sm px-3 py-1 rounded-full border focus:outline-none transition",
  statusSelectEnabled:
    "bg-fuchsia-100 text-zinc-800 border-fuchsia-600 cursor-pointer hover:bg-fuchsia-300 hover:scale-[1.04] hover:shadow-sm",
  statusSelectDisabled:
    "bg-gray-50 text-gray-400 cursor-not-allowed border-gray-200",

  // Reschedule button
  rescheduleButton: "text-xs px-3 py-1 rounded-full border transition",
  rescheduleButtonEnabled:
    "bg-fuchsia-100 text-zinc-800 border-fuchsia-600 hover:bg-fuchsia-300 cursor-pointer hover:scale-[1.04] active:scale-85",
  rescheduleButtonDisabled:
    "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed",

  // Reschedule form
  rescheduleForm: "flex flex-col items-end gap-2 w-full",
  rescheduleDateInput:
    "text-xs px-3 py-2 rounded-full border border-fuchsia-600 bg-fuchsia-100 cursor-pointer hover:bg-fuchsia-300 w-full md:w-48 lg:w-56",
  rescheduleTimeInput:
    "text-xs px-3 py-2 rounded-full border border-fuchsia-600 bg-fuchsia-100 cursor-pointer hover:bg-fuchsia-300 w-full md:w-48 lg:w-56",
  rescheduleButtons: "flex gap-2",
  saveButton:
    "text-xs px-3 py-2 active:scale-85 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-800 cursor-pointer transition",
  cancelButton:
    "text-xs px-3 py-2 active:scale-85 rounded-full border border-rose-700 bg-rose-200 text-zinc-800 hover:bg-rose-500 cursor-pointer transition",
};
