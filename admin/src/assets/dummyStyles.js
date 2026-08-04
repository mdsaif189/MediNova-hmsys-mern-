// assets/dummyStyles.js

// assets/dummyStyles.js
export const doctorDetailStyles = {
  // Layout styles
  pageContainer: "min-h- font-serif  p-4 sm:p-6",
  maxWidthContainer: " max-w-4xl mx-auto",
  maxWidthContainerLg: "max-w-6xl mx-auto",
  maxWidthContainerXL: "max-w-9xl",

  // Header styles
  headerContainer: "text-center mb-12",
  headerFlexContainer:
    "flex flex-col sm:flex-row justify-center items-center gap-3 mb-3",
  headerIconContainer:
    "p-3 animate-pulse bg-linear-to-tr from-indigo-800 via-fuchsia-50 to-fuchsia-800 rounded-full shadow-lg",
  headerTitle:
    "text-3xl flex items-center m-0 p-0 sm:text-4xl mt-1 md:text-4xl font-bold bg-gradient-to-bl from-fuchsia-900 via-voilet-700 to-pink-500 bg-clip-text text-transparent mt-2 sm:mt-0",

  // Form styles
  formContainer:
    " animate__animated animate__zoomInUp bg-black/10 backdrop-blur-md border border-fuchsia-400/70 shadow-2xl p-6 sm:p-8 rounded-3xl mb-16 hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1",
  formGrid: "grid grid-cols-1 md:grid-cols-2 gap-6",
  slotTitle:
    "text-lg font-semibold bg-gradient-to-tl from-fuchsia-900 via-voilet-700 to-pink-500 bg-clip-text text-transparent",

  // Input styles
  inputBase:
    "p-3 rounded-full border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
  textareaBase:
    "p-3 rounded-xl md:col-span-2 border-2 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
  inputWithIcon: "pr-12",

  // File upload styles
  fileInput:
    "w-40 md:w-[180px] border-1 border-fuchsia-600 rounded-full p-2 text-sm bg-fuchsia-200 focus:border-indigo-400 transition hover:bg-fuchsia-300 hover:scale-[1.03]  transition-transform duration-300 ease-in-out cursor-pointer",
  imagePreview:
    "h-12 w-12 md:h-16 md:w-16 rounded-full shadow-md border-2 border-fuchsia-500 object-cover",
  removeImageButton:
    "absolute -top-2 -right-1.5 inline-flex items-center justify-center bg-rose-600 text-white rounded-full p-1 cursor-pointer hover:bg-rose-700 hover:scale-[1.2] transition-transform duration-300 ease-in-out",

  // Password field styles
  passwordToggleButton:
    "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer text-zinc-800",

  // Schedule section styles
  scheduleContainer:
    "p-6 bg-fuchsia-200 rounded-2xl border-1 border-fuchsia-600",
  scheduleHeader: "flex items-center gap-3 mb-4",
  scheduleInputsContainer: "flex flex-wrap items-center gap-3",
  scheduleDateInput:
    "p-3 rounded-full border-2 border-fuchsia-600 w-full sm:w-auto",
  scheduleTimeSelect:
    "p-3 rounded-full border-2 border-fuchsia-600 w-full sm:w-auto",
  addSlotButton:
    "px-5 py-3 bg-emerald-500 text-white rounded-full flex items-center gap-2 w-full sm:w-auto justify-center",
  slotsGrid:
    "mt-4 space-y-2 max-w-9xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-3 gap-4",
  slotItem:
    "flex justify-between items-center bg-fuchsia-100 p-3 rounded-xl border border-fuchsia-600 shadow-sm hover:shadow-md text-zinc-800 hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300",

  // Submit button styles
  submitButtonContainer: "md:col-span-2 flex justify-center mt-6",
  submitButton:
    "px-8 py-4 rounded-full font-semibold shadow-xl w-full md:w-auto",
  submitButtonEnabled:
    "bg-linear-to-r from-fuchsia-500 to-indigo-300 text-white",
  submitButtonDisabled: "opacity-60 cursor-not-allowed",

  // Toast styles
  toastContainer:
    "fixed top-6 right-3 left-3 sm:right-6 sm:left-auto p-4 rounded-xl shadow-xl flex items-center gap-3",
  toastSuccess: "bg-emerald-50 border border-fuchsia-300 text-fuchsia-600",
  toastError: "bg-rose-50 border border-rose-300 text-rose-700",

  // Doctor list styles
  doctorListContainer: "max-w-4xl mx-auto mt-8",
  doctorListGrid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  doctorCard: "p-4 rounded-xl border border-fuchsia-600 bg-fuchsia-200 shadow",
  doctorCardContent: "flex items-center gap-3",
  doctorImage: "h-12 w-12 rounded-full object-cover",
  doctorName: "font-semibold",
  doctorSpecialization: "text-sm text-zinc-600",

  // Labels and text
  label: "block text-sm font-medium text-zinc-700 mb-2",
  emptyState: "text-center text-gray-500",

  // Cursor utilities
  cursorPointer: "cursor-pointer",
  cursorNotAllowed: "cursor-not-allowed",
};

// assets/dummyStyles.js

export const pageStyles = {
  container: "min-h-screen font-serif  p-3 sm:p-4 md:p-6 lg:p-8",
  maxWidthContainer: "max-w-[1400px] mx-auto",

  headerContainer:
    "flex flex-col   sm:flex-row items-start sm:items-center justify-between gap-4 mb-6",
  headerTitleSection: "w-full  sm:w-auto ",
  headerTitle:
    "text-md  sm:text-2xl font-bold animate-pulse bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
  headerSubtitle: "text-xs  sm:text-sm text-zinc-700",
  headerControlsSection: "w-full sm:w-auto",

  searchContainer:
    "flex items-center border border-fuchsia-200 bg-fuchsia-200 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300 rounded-full px-3 py-2 shadow-sm w-full sm:w-72",
  searchIcon: "text-fuchsia-800",
  searchInput:
    "ml-3 w-full outline-none text-zinc-900 placeholder-zinc-400 bg-transparent text-sm",

  filterContainer:
    "flex items-center flex-col md:flex-row lg:flex-row gap-2 w-full sm:w-auto",
  dateFilter:
    "bg-fuchsia-200 hover:scale-[1.02] tarnsition-transform duration-300 ease-in-out hover:bg-fuchsia-300 cursor-pointer rounded-full px-3 py-2 shadow-sm flex items-center gap-2 w-full sm:w-auto",
  dateFilterIcon: "text-fuchsia-500 cursor-pointer",
  dateInput:
    "text-sm cursor-pointer outline-none text-zinc-900 bg-transparent w-full",

  selectFilter:
    "text-sm px-3 py-2  rounded-full bg-fuchsia-300 hover:scale-[1.02] tarnsition-transform duration-300 ease-in-out hover:bg-fuchsia-400 cursor-pointer shadow-sm outline-fuchsia-500 w-full sm:w-auto",
  clearButton:
    "ml-0 sm:ml-2 px-3 cursor-pointer py-2 rounded-full bg-emerald-600 text-white text-sm shadow-sm hover:opacity-95 transition w-full sm:w-auto",

  loadingErrorContainer:
    "col-span-full text-center text-zinc-800 py-12 rounded-lg  border border-fuchsia-500",
  errorContainer:
    "col-span-full text-center text-rose-600 py-6 rounded-lg  border border-rose-300",
  noResultsContainer:
    "col-span-full text-center text-zinc-800 py-12 rounded-lg bg-black/10 border border-fuchsia-500",

  gridContainer:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",

  card: " p-3 sm:p-5 md:p-6 rounded-3xl animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg  flex flex-col gap-4  transition",
  cardHeader: "flex items-start lg:line-clamp-2 justify-between gap-3",
  cardTitle: "text-base sm:text-lg font-bold text-zinc-900 truncate",
  patientInfo: "text-xs sm:text-sm text-fuchsia-600 flex items-center gap-2",
  doctorInfo: "mt-1 text-xs sm:text-sm text-zinc-800 truncate",
  doctorSpeciality: "font-medium text-fuchsia-600",

  feeLabel:
    "text-nd lg:pt-3 lg:justify-start flex items-center font-bold text-zinc-800 text-xs sm:text-sm",
  feeAmount:
    "text-lg sm:text-xl font-semibold lg:justify-start text-rose-800 flex items-center justify-end gap-1",

  slotContainer:
    "inline-flex items-center gap-2 text-sm text-zinc-800 bg-fuchsia-100 px-3 py-1 rounded-full",
  slotIcon: "text-fuchsia-800",

  statusBadge: "text-xs px-3 py-1 rounded-full",

  cancelButton: (isDisabled, isCompleted) =>
    `px-3 py-2 cursor-pointer rounded-full text-sm flex items-center gap-2 transition ${
      isDisabled
        ? "bg-rose-50 text-rose-400 opacity-60 cursor-not-allowed"
        : "bg-rose-300 border border-rose-600 tex-zinc-800 hover:scale-105 hover:bg-rose-500"
    }`,

  showMoreButton:
    "px-4 py-2 cursor-pointer rounded-full bg-fuchsia-200 border border-fuchsia-500 shadow-sm hover:shadow-md transition",
};

export const statusClasses = (status) => {
  const s = (status || "").toLowerCase();
  if (s === "confirmed")
    return "bg-cyan-50 text-cyan-700 border border-cyan-100";
  if (s === "completed")
    return "bg-emerald-50 text-emerald-700 border border-emerald-100";
  if (s === "rescheduled")
    return "bg-yellow-50 text-yellow-700 border border-yellow-100";
  if (s === "canceled" || s === "cancelled")
    return "bg-rose-50 text-rose-700 border border-rose-100";
  // default: pending
  return "bg-emerald-50 text-emerald-700 border border-emerald-100";
};

export const keyframesStyles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px) scale(.995); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

// Add to the existing dummyStyles.js file
export const dashboardStyles = {
  // Layout styles
  pageContainer: "min-h-screen font-serif p-4 sm:p-6",
  maxWidthContainer: "max-w-7xl mx-auto",

  // Header styles
  headerContainer: "flex items-center justify-between mb-6",
  headerTitle:
    " Left text-2xl md:text-3xl font-bold animate-pulse bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
  headerSubtitle:
    "text-sm text-mauve-800 mt-1 animate__animated animate__fadeInLeftBig",

  // Stats section styles
  statsGrid:
    "animate__animated animate__fadeInRightBig grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6",
  statCard: "p-4   rounded-full  shadow-sm border border-black",
  statCardContent: "flex items-center gap-3",
  statIconContainer: "p-2 bg-white rounded-full shadow-inner",
  statLabel: "text-sm  text-white",
  statValue: "text-xl font-semibold text-zinc-950",

  // Search section styles
  searchLabel: "block text-lg text-zinc-900 mb-1",
  searchContainer: "flex items-center gap-2 max-w-md ",
  searchInputContainer: "relative flex-1 animate__animated animate__flipInX",
  searchInput:
    "pl-10 pr-4 py-2 rounded-full shadow-sm border border-fuchsia-200 bg-fuchsia-200 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 w-full hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300",
  searchIcon: "absolute left-3 top-2.5 w-5 h-5 text-fuchsia-800",
  clearButton:
    "px-3 py-2 bg-green-500 text-white rounded-full shadow hover:bg-green-600",

  // Doctors table styles
  tableContainer:
    "animate__animated animate__fadeInUpBig bg-linear-to-t from-fuchsia-400 via-fuchsia-100 to-purple-300 rounded-2xl shadow overflow-hidden",
  tableHeader:
    "px-6 py-4 border-b border-fuchsia-600 flex items-center justify-between",
  tableTitle: "text-lg font-semibold text-zinc-900",
  tableCount: "text-sm text-mauve-700",
  errorContainer: "px-6 py-4 border-b border-fuchsia-400 text-sm text-rose-600",
  tableWrapper: "hidden md:block overflow-x-auto",
  table: "min-w-full divide-y divide-fuchsia-200",
  tableHead: "bg-fuchsia-50",
  tableHeaderCell:
    "px-6 py-3 text-left text-xs font-medium text-zinc-800 uppercase tracking-wider",
  tableBody: "bg-white divide-y divide-fuchsia-200 cursor-pointer",
  tableRow:
    "group transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
  tableRowEven: "bg-fuchsia-200 cursor-pointer hover:bg-fuchsia-400",
  tableRowOdd: "bg-fuchsia-300 cursor-pointer hover:bg-fuchsia-500",
  tableCell: "px-6 py-4 whitespace-nowrap",
  tableCellFlex: "flex items-center gap-4",
  verticalLine:
    "w-1 h-12 rounded-md mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-linear-to-b from-fuchsia-500 to-rose-400",
  doctorImage: "w-12 h-12 rounded-full object-cover border-2 border-purple-300",
  doctorName: "text-sm font-medium text-slate-800",
  doctorId: "text-xs text-slate-700 mt-0.5",
  doctorSpecialization: "text-sm text-zinc-800",
  feeText: "text-sm text-right text-zinc-900",
  appointmentsText: "text-sm text-center text-zinc-900",
  completedText: "text-sm text-center text-emerald-600",
  canceledText: "text-sm text-center text-rose-800",
  earningsText: "text-sm text-right font-semibold text-mist-800",

  // Mobile view styles
  mobileDoctorContainer: "md:hidden px-4 py-4",
  mobileDoctorGrid: "space-y-3",
  mobileDoctorCard:
    "bg-fuchsia-100 rounded-xl shadow p-3 border border-fuchsia-600",
  mobileDoctorHeader: "flex items-center justify-between",
  mobileDoctorImage: "w-12 h-12 rounded-full object-cover",
  mobileDoctorName: "text-sm font-medium text-slate-800",
  mobileDoctorSpecialization: "text-xs text-zinc-600",
  mobileDoctorFee: "text-sm text-zinc-700 font-semibold",
  mobileStatsGrid: "mt-3 grid grid-cols-3 gap-3 text-center",
  mobileStatLabel: "text-xs text-zinc-500",
  mobileStatValue: "text-sm font-semibold text-green-600",
  mobileEarningsContainer:
    "mt-3 flex items-center justify-between text-sm text-zinc-800",

  // Show more button styles
  showMoreContainer: "px-6 py-4 border-t border-green-50 flex justify-center",
  showMoreButton:
    "px-4 py-2 rounded-full bg-fuchsia-300 border bg-linear-to-r from-fuchsia-950 via-purple-600 to-fuchsia-400 text-black shadow-sm hover:bg-fuchsia-700 transition",

  // Cursor utilities
  cursorPointer: "cursor-pointer",
  cursorNotAllowed: "cursor-not-allowed",

  // Text colors (for reuse)
  textSlate600: "text-slate-600",
  textSlate700: "text-slate-700",
  textSlate800: "text-slate-800",
  textEmerald600: "text-emerald-600",
  textRose500: "text-rose-500",
  textRose600: "text-rose-600",
};

// assets/dummyStyles.js
export const addServiceStyles = {
  // Container styles
  container: {
    main: "min-h-screen font-serif relative flex items-center justify-center p-4 sm:p-6 overflow-x-hidden ",
    form: "animate__animated animate__zoomInUp w-full max-w-4xl bg-black/10 cursor-pointer backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-fuchsia-500 box-border hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-102 transition-[all] duration-300 ease-in-out hover:-translate-y-1",
  },

  // Header styles
  header: {
    title:
      "text-2xl sm:text-3xl font-extrabold animate-pulse bg-gradient-to-t from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
    subtitle: "text-sm text-zinc-800 mt-1  ",
  },

  // Button styles
  buttons: {
    reset:
      "w-full sm:w-auto px-4 py-1 cursor-pointer rounded-full focus:active:scale-75 bg-fuchsia-200 cursor-pointer text-zinc-800 border border-fuchsia-500 hover:shadow-sm hover:scale-[1.05] transition-transform duration-300 ease-in-out hover:bg-fuchsia-300",
    submit:
      "inline-flex justify-center items-center gap-2 w-full sm:w-auto px-5 py-2 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 text-white font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-60",
    addInstruction:
      "inline-flex cursor-pointer items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors",
    uploadImage:
      "flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-200 hover:shadow transition-shadow",
    removeImage:
      " focus:active:scale-85 px-3 py-2 rounded-full bg-fuchsia-200 border border-rose-800 hover:shadow transition-shadow hover:bg-fuchsia-300 hover:text-rose-600 cursor-pointer",
    addSlot:
      "w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 text-white font-medium hover:shadow-lg transition-all duration-200",
    slotRemove: "p-1 rounded-full xl:-mr-2 hover:bg-white transition-colors",
    toastClose: "p-1 rounded-full hover:bg-white/50 transition-colors",
  },

  // Image upload styles
  imageUpload: {
    container: (hasError) =>
      `w-full rounded-2xl p-1  ${
        hasError
          ? "border-1 border-rose-400 bg-linear-to-b from-rose-300 to-rose-200"
          : "bg-linear-to-br from-fuchsia-300 to-rose-200 border border-fuchsia-500"
      } shadow-inner flex flex-col items-center gap-4`,
    preview:
      "w-full h-56 rounded-xl overflow-hidden bg-fuchsia-100 flex items-center justify-center border border-fuchsia-500",
    placeholder: "flex flex-col items-center text-zinc-700",
  },

  // Input/Form field styles
  formFields: {
    input: (hasError) =>
      `mt-2 w-full px-4 py-3 rounded-full border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer ${
        hasError
          ? "border-2 border-red-200"
          : "border border-fuchsia-500 focus:ring-fuchsia-400"
      }`,
    textarea: (hasError) =>
      `mt-2 w-full px-4 py-3 rounded-2xl border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer shadow-md resize-none transition-all ${
        hasError
          ? "border-2 border-red-200"
          : "border border-emerald-100 focus:ring-emerald-200"
      }`,
    select:
      "mt-2 w-full px-4 py-3 rounded-full border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
    smallSelect:
      "mt-1 w-full px-3 py-2 rounded-full border-1 border-fuchsia-600 bg-fuchsia-100 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
    timeSelect:
      "mt-1 w-full px-2 py-2 rounded-full border border-fuchsia-500 text-zinc-800 bg-fuchsia-100 appearance-none focus:ring-2 focus:ring-emerald-200 focus:outline-none",
    ampmSelect:
      "mt-1 w-full px-1 py-2 rounded-full border border-fuchsia-500 text-zinc-800 bg-fuchsia-100 appearance-none focus:ring-2 focus:ring-emerald-200 focus:outline-none",
  },

  // Instruction styles
  instructions: {
    container: (hasError) =>
      `mt-3 space-y-2 ${
        hasError ? "ring-2 ring-red-100 rounded-xl p-2" : ""
      } max-h-44 overflow-auto pr-2`,
    item: "flex items-start gap-3 my-2 bg-fuchsia-100 rounded-full p-3 border border-fuchsia-500 shadow-sm hover:shadow transition-shadow min-w-0",
    input:
      "flex-1 min-w-0 px-3 py-2 rounded-full border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all hover:bg-fuchsia-300 hover:scale-[1.03] transition-transform duration-300 ease-in-out cursor-pointer",
    removeButton:
      "p-2 rounded-full cursor-pointer hover:bg-rose-200 transition-colors",
  },

  // Slots styles
  slots: {
    container: (hasError) =>
      `border-1 border-fuchsia-600 bg-fuchsia-200 placeholder:text-zinc-700 shadow-sm w-full focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-800 transition-all  rounded-2xl p-3 ${
        hasError ? "border-1 border-fuchsia-400" : "border border-fuchsia-500"
      } shadow-sm`,
    slotItem:
      "flex items-center gap-2 bg-linear-to-br from-fuchsia-300 to-fuchsia-400 border border-fuchsia-600 px-2 py-2 my-1 rounded-full shadow hover:shadow-md transition-shadow min-w-0",
    slotText:
      "text-xs whitespace-nowrap xl:text-xs lg:text-xs lg:whitespace-nowrap xl:whitespace-nowrap font-medium max-w-[180px] sm:max-w-[320px] md:max-w-[300px]",
  },

  // Toast notification styles
  toast: {
    container: "fixed top-6 right-6 z-50 w-full max-w-sm",
    toastBase:
      "flex items-start gap-4 p-4 rounded-2xl border shadow-xl transform transition-all duration-300",
    toastError: "bg-linear-to-r from-red-50 to-orange-50 border-red-100",
    toastInfo: "bg-linear-to-r from-blue-50 to-cyan-50 border-blue-100",
    toastSuccess:
      "bg-linear-to-r from-emerald-50 to-teal-50 border-emerald-100",
    iconContainer: (type) => {
      const styles = {
        error: "bg-linear-to-r from-red-100 to-orange-100 text-red-600",
        info: "bg-linear-to-r from-blue-100 to-cyan-100 text-blue-600",
        success: "bg-linear-to-r from-emerald-100 to-teal-100 text-emerald-600",
      };
      return `flex items-center justify-center w-10 h-10 rounded-full ${styles[type] || styles.success}`;
    },
    title: "font-semibold text-sm text-zinc-800",
    message: "text-xs text-zinc-950 mt-1 truncate",
  },

  // Label styles
  labels: {
    standard: "text-sm font-medium text-zinc-800",
    small: "text-xs text-zinc-700",
  },

  // Grid/Spacing styles
  grids: {
    main: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
    formFields: "grid grid-cols-1 md:grid-cols-2 gap-6",
    timeGrid:
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-3 mb-4",
    timeSubGrid: "grid grid-cols-3 gap-2 min-w-0",
    slotsGrid:
      "grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-1 overflow-auto gap-2 max-h-screen pr-2",
  },

  // Header action container
  headerActions:
    "flex w-full sm:w-auto  flex-col sm:flex-row items-stretch sm:items-center gap-3",

  // Other reusable styles
  icon: {
    number: "font-semibold text-zinc-800",
    clock: "w-4 h-4 xl:w-6 xl:h-6 text-emerald-600",
    trash: "w-4 h-4  text-rose-500",
    removeInstruction: "w-4 h-4 text-rose-500",
  },

  // Custom CSS for animations and scrollbars
  customCSS: `
    @keyframes slideIn {
      from {
        transform: translateX(12px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    .animate-slideIn {
      animation: slideIn 300ms ease both;
    }

    .max-h-44::-webkit-scrollbar,
    .max-h-36::-webkit-scrollbar,
    .overflow-auto::-webkit-scrollbar {
      height: 6px;
      width: 6px;
    }
    .max-h-44::-webkit-scrollbar-thumb,
    .max-h-36::-webkit-scrollbar-thumb,
    .overflow-auto::-webkit-scrollbar-thumb {
      background: rgba(0,0,0,0.08);
      border-radius: 9999px;
    }
  `,
};

// assets/dummyStyles.js - ADDING DOCTOR LIST STYLES

// ... (existing styles remain the same)

export const doctorListStyles = {
  // ✅ Clean & Scannable Layout Class Strings
  container: "min-h-screen font-serif p-4 sm:p-6 md:p-8 overflow-y-auto",

  headerContainer: "max-w-6xl mx-auto mb-6",
  headerTopSection:
    "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
  headerIconContainer: "flex items-center gap-3 w-full sm:w-auto",
  headerIcon:
    "p-3 animate-pulse bg-linear-to-tl animate-pulse from-indigo-800 via-fuchsia-50 to-fuchsia-800 rounded-full shadow-lg transform transition",
  headerIconSvg: "text-zinc-800 font-extrabold",
  headerTitle:
    "text-4xl sm:text-lg font-bold animate-pulse bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
  headerSubtitle: "text-sm sm:text-md text-zinc-700",

  headerSearchContainer:
    "w-full sm:w-auto mt-3 sm:mt-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
  searchBox:
    "flex items-center w-full sm:w-96 border border-fuchsia-200 bg-fuchsia-200 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300 rounded-full px-3 py-2 shadow-sm ",
  searchIcon: "text-fuchsia-800",
  searchInput:
    "ml-3 w-full outline-none text-zinc-900 placeholder-zinc-400 bg-transparent",
  clearButton:
    "px-3 py-2 cursor-pointer rounded-full bg-emerald-600 text-white shadow hover:opacity-95 transition w-full sm:w-auto",

  filterContainer: "flex flex-wrap gap-2 pt-5",
  filterButton: (isActive, color) => {
    const base =
      "text-xs px-3 cursor-pointer py-1 rounded-full transition border";
    if (color === "emerald") {
      return isActive
        ? `${base} bg-emerald-700 text-white border-emerald-700`
        : `${base} bg-white text-emerald-700 border-emerald-400`;
    } else if (color === "red") {
      return isActive
        ? `${base} bg-rose-600 text-white border-rose-800`
        : `${base} bg-white text-rose-600 border-rose-500`;
    }
    return base;
  },

  loadingContainer: "text-center text-fuchsia-950 py-8",

  noResultsContainer:
    "col-span-full text-center text-zinc-800 py-12 text-lg font-medium",

  gridContainer:
    "max-w-6xl grid xl:grid-cols-2 lg:grid-cols-2 lg:gap-3 xl:gap-4 mx-auto items-start space-y-4",

  article:
    "animate__animated animate__zoomInUp hover:scale-[1.02] transition-transform duration-400 ease-in-out cursor-pointer bg-linear-to-tr from-fuchsia-200 to-fuchsia-100 rounded-2xl shadow-md border border-fuchsia-500 overflow-hidden transition-all duration-300",
  articleContent:
    "flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 sm:p-4 md:p-5",

  doctorImage:
    "w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-fuchsia-700 shadow-sm mx-auto sm:mx-0",

  doctorInfoContainer: "flex-1 min-w-0 w-full",
  doctorHeader:
    "flex flex-col sm:flex-row sm:items-start items-start justify-between gap-3 w-full",
  doctorName:
    "text-base sm:text-lg md:text-xl bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent font-bold truncate",

  availabilityBadge: (isAvailable) =>
    `ml-0 sm:ml-2 mt-2 sm:mt-0 inline-flex items-center gap-2 text-xs font-medium px-2 py-0.5 rounded-full ${
      isAvailable
        ? "bg-emerald-50 text-emerald-700"
        : "bg-rose-200 text-rose-600"
    }`,
  availabilityDot: (isAvailable) =>
    `w-2 h-2 rounded-full ${isAvailable ? "bg-emerald-600" : "bg-rose-600"}`,

  doctorDetails: "text-sm text-zinc-800 truncate mt-2 sm:mt-1",

  ratingContainer: "flex items-center gap-3 mt-3 sm:mt-0 sm:ml-4",
  rating: "text-sm text-amber-700 flex items-center gap-1",
  toggleButton: (isOpen) =>
    `p-2 rounded-full cursor-pointer bg-fuchsia-300 hover:scale-[1.1] transition-transform duration-300 ease-in-out hover:bg-fuchsia-500 shadow-sm transform transition ${
      isOpen ? "rotate-180" : "rotate-0"
    }`,

  statsContainer:
    "mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-3",
  statsLabel: "text-sm text-zinc-950 font-bold",
  statsValue: "text-sm text-zinc-700 font-medium flex items-center gap-2",

  actionContainer:
    "w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2",
  deleteButton:
    "px-3 py-1 cursor-pointer rounded-full bg-rose-50 text-rose-600 text-xs flex items-center gap-2 hover:bg-rose-700 hover:text-white transition",
  feesLabel: "text-md font-bold text-zinc-950",
  feesValue: "text-sm text-zinc-700 font-medium flex items-center gap-1",

  // ✅ Clean inner container responsive overflow layout mapping
  expandableContent:
    "px-4 md:px-5 bg-linear-to-tl from-fuchsia-100 to-fuchsia-300 to-voilet-600 overflow-y-auto sm:overflow-visible",

  aboutSection: "col-span-2",
  aboutHeading: "text-md font-bold text-zinc-950 mb-1",
  aboutText: "text-sm text-zinc-800 break-words whitespace-normal",

  qualificationsHeading: "text-md text-zinc-950 font-bold",
  qualificationsText: "text-sm text-zinc-800 break-words whitespace-normal",

  scheduleHeading: "text-md text-zinc-950 font-bold",
  scheduleDate: "text-xs text-zinc-800",
  scheduleSlot:
    "text-xs px-3 py-1 rounded-full border border-fuchsia-500 shadow-sm break-words",

  statsSidebar:
    "col-span-1 flex flex-col sm:flex-row md:flex-col xl:flex-col lg:flex-col gap-3 items-start md:items-end",
  statsItemHeading: "text-md text-zinc-950 font-bold",
  statsItemValue: "text-sm text-zinc-800",
  locationValue: "text-sm sm:whitespace-nowrap whitespace-normal text-zinc-800",

  showMoreButton:
    "px-5 py-2 cursor-pointer rounded-full bg-fuchsia-200 text-black border border-fuchsia-500 shadow-sm hover:shadow-md transition",
  showMoreContainer: "col-span-full flex justify-center mt-4",
};

// export const doctorListStyles = {
//   container: "min-h-screen font-serif  p-4 sm:p-6 md:p-8 no-scrollbar",
//   headerContainer: "max-w-6xl  mx-auto mb-6",
//   headerTopSection:
//     "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
//   headerIconContainer: "flex items-center  gap-3 w-full sm:w-auto",
//   headerIcon:
//     "p-3 bg-linear-to-tl from-indigo-800 via-fuchsia-50 to-fuchsia-800 rounded-full shadow-lg transform transition",
//   headerIconSvg: "text-zinc-800 font-extrabold",
//   headerTitle:
//     "text-4xl sm:text-lg font-bold bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
//   headerSubtitle: "text-sm sm:text-md text-zinc-700",

//   headerSearchContainer:
//     "w-full sm:w-auto mt-3 sm:mt-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
//   searchBox:
//     "flex items-center w-full sm:w-96 border border-fuchsia-200 bg-fuchsia-200 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 w-full hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300 rounded-full px-3 py-2 shadow-sm ",
//   searchIcon: "text-fuchsia-800",
//   searchInput:
//     "ml-3 w-full outline-none text-zinc-900 placeholder-zinc-400 bg-transparent",
//   clearButton:
//     "px-3 py-2 cursor-pointer rounded-full bg-emerald-600 text-white shadow hover:opacity-95 transition w-full sm:w-auto",

//   filterContainer: "flex flex-wrap gap-2 pt-5",
//   filterButton: (isActive, color) => {
//     const base =
//       "text-xs px-3 cursor-pointer py-1 rounded-full transition border";
//     if (color === "emerald") {
//       return isActive
//         ? `${base} bg-emerald-700 text-white border-emerald-700`
//         : `${base} bg-white text-emerald-700 border-emerald-400`;
//     } else if (color === "red") {
//       return isActive
//         ? `${base} bg-rose-600 text-white border-rose-800`
//         : `${base} bg-white text-rose-600 border-rose-500`;
//     }
//     return base;
//   },

//   loadingContainer: "text-center text-fuchsia-950 py-8",
//   noResultsContainer: "text-center text-zinc-800 py-8",

//   gridContainer:
//     "max-w-6xl grid xl:grid-cols-2 lg:grid-cols-2 lg:gap-3 xl:gap-4 mx-auto items-start space-y-4",

//   article:
//     "bg-linear-to-tr from-fuchsia-200 to-fuchsia-100 rounded-2xl shadow-md border border-fuchsia-500 overflow-hidden transition-all duration-300",
//   articleContent:
//     "flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 sm:p-4 md:p-5",

//   doctorImage:
//     "w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-fuchsia-700 shadow-sm mx-auto sm:mx-0",

//   doctorInfoContainer: "flex-1 min-w-0 w-full",
//   doctorHeader:
//     "flex flex-col sm:flex-row sm:items-start items-start justify-between gap-3 w-full",
//   doctorName:
//     "text-base sm:text-lg md:text-xl bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent font-bold truncate",

//   availabilityBadge: (isAvailable) =>
//     `ml-0 sm:ml-2 mt-2 sm:mt-0 inline-flex items-center gap-2 text-xs font-medium px-2 py-0.5 rounded-full ${
//       isAvailable
//         ? "bg-emerald-50 text-emerald-700"
//         : "bg-rose-200 text-rose-600"
//     }`,
//   availabilityDot: (isAvailable) =>
//     `w-2 h-2 rounded-full ${isAvailable ? "bg-emerald-600" : "bg-rose-600"}`,

//   doctorDetails: "text-sm text-zinc-800 truncate mt-2 sm:mt-1",

//   ratingContainer: "flex items-center gap-3 mt-3 sm:mt-0 sm:ml-4",
//   rating: "text-sm text-amber-700 flex items-center gap-1",
//   toggleButton: (isOpen) =>
//     `p-2 rounded-full cursor-pointer bg-fuchsia-300 hover:scale-[1.1] transition-transform duration-300 ease-in-out hover:bg-fuchsia-500 shadow-sm transform transition ${
//       isOpen ? "rotate-180" : "rotate-0"
//     }`,

//   statsContainer:
//     "mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-3",
//   statsLabel: "text-sm text-zinc-950 font-bold",
//   statsValue: "text-sm text-zinc-700 font-medium flex items-center gap-2",

//   actionContainer:
//     "w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2",
//   deleteButton:
//     "px-3 py-1 cursor-pointer rounded-full bg-rose-50 text-rose-600 text-xs flex items-center gap-2 hover:bg-rose-700 hover:text-white transition",
//   feesLabel: "text-md font-bold text-zinc-950",
//   feesValue: "text-sm text-zinc-700 font-medium flex items-center gap-1",

//   expandableContent:
//     "px-4 md:px-5 bg-linear-to-tl from-fuchsia-100 to-fuchsia-300 to-voilet-600 overflow-auto sm:overflow-visible",

//   aboutSection: "col-span-2",
//   aboutHeading: "text-md font-bold text-zinc-950 mb-1",
//   aboutText: "text-sm text-zinc-800 break-words whitespace-normal",

//   qualificationsHeading: "text-md text-zinc-950 font-bold",
//   qualificationsText: "text-sm text-zinc-800 break-words whitespace-normal",

//   scheduleHeading: "text-md text-zinc-950 font-bold",
//   scheduleDate: "text-xs text-zinc-800",
//   scheduleSlot:
//     "text-xs px-3 py-1 rounded-full border border-fuchsia-500 shadow-sm break-words",

//   statsSidebar:
//     "col-span-1 flex flex-col sm:flex-row md:flex-col xl:flex-col lg:flex-col gap-3 items-start md:items-end",
//   statsItemHeading: "text-md text-zinc-950 font-bold",
//   statsItemValue: "text-sm text-zinc-800",
//   locationValue: "text-sm sm:whitespace-nowrap whitespace-normal text-zinc-800",

//   showMoreButton:
//     "px-5 py-2 cursor-pointer rounded-full bg-fuchsia-200 text-black border border-fuchsia-500 shadow-sm hover:shadow-md transition",
//   showMoreContainer: "col-span-full flex justify-center mt-4",
// };

// Add to the existing dummyStyles.js file
export const navbarStyles = {
  // Layout styles
  // header: "relative font-serif",
  // navContainer: "ml-2 max-w-7xl lg:px-7 xl:px-2 px-4 py-5",
  // flexContainer: "flex items-center justify-between",

  // // Logo section styles
  // logoContainer: "flex items-center gap-2",
  // logoImage: "w-18 h-18 rounded-full",
  // logoLink:
  //   "text-3xl xl:block lg:text-xs xl:text-xl font-bold bg-linear-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent",
  // logoSubtext: "text-xs xl:block text-gray-700",

  // // Center navigation (desktop)
  // centerNavContainer: "hidden lg:flex items-center justify-center relative",
  // glowEffect: "glow relative rounded-3xl  ",
  // centerNavInner: "relative flex items-center w-full h-full",
  // centerNavScrollContainer:
  //   "center-inner relative whitespace-nowrap rounded-[23px] bg-black/20 backdrop-blur-sm lg:px-2 px-4 py-2 flex items-center gap-2 border-2 border-fuchsia-800 overflow-x-auto font-bold ",

  // // Center nav items
  // centerNavItemBase:
  //   "relative flex flex-col lg:text-xs lg:-mx-2 xl:text-md items-center gap-1 px-3 py-2 rounded-lg transition-all text-sm",
  // centerNavItemActive: "text-emerald-400 font-semibold",
  // centerNavItemInactive: "text-gray-700 hover:text-emerald-600",

  // // Right section styles
  // rightContainer: "flex items-center gap-3 ",

  // new code start
  // Add these updates to your 'ns' object
  header: "relative font-serif w-full overflow-hidden",
  navContainer: "max-w-[1600px] mx-auto px-4 py-3", // Centered container
  flexContainer: "flex items-center justify-between w-full gap-4",

  // Logo
  logoContainer: "flex items-center gap-3 shrink-0 ml-5", // shrink-0 keeps logo size
  logoLink:
    "text-2xl font-bold bg-gradient-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent leading-none",
  logoSubtext: "text-[10px] text-gray-600 uppercase tracking-widest",

  // Center - Ensure it doesn't push the button
  centerNavContainer: "hidden lg:flex items-center relative ",
  centerNavScrollContainer:
    "nav center-inner relative  whitespace-nowrap rounded-[23px] bg-white/20 backdrop-blur-sm px-3 py-3 flex items-center gap-3 border-2 border-fuchsia-500 font-bold",

  // Right
  rightContainer: "flex items-center justify-end shrink-0 mr-15",

  // new code ends

  signOutButton:
    "hidden lg:mx-1 lg:text-xs whitespace-nowrap xl:mx-1 lg:-mr-6 xl:mr-5 lg:flex px-4 py-2 cursor-pointer rounded-full bg-amber-500 text-white text-sm items-center gap-2 shadow-sm",
  loginButton:
    "px-3 py-2 cursor-pointer rounded-full border bg-white text-emerald-600 text-sm shadow-sm",

  // Mobile menu button
  mobileMenuButton:
    "lg:hidden p-3 rounded-xl bg-fuchsia-200 shadow cursor-pointer hover:scale-103 transition-transform duration-300 ease-out hover:bg-fuchsia-400",

  // Mobile menu overlay
  mobileOverlay: "fixed inset-0 z-10 lg:hidden",

  // Mobile menu container
  mobileMenuContainer: "mt-3 lg:hidden z-20 relative",
  mobileMenuInner: "rounded-xl bg-fuchsia-200 shadow-md p-3 space-y-2 border",

  // Mobile menu items
  mobileItemBase: "flex items-center gap-3 px-2 py-2 rounded-md",
  mobileItemActive: "bg-emerald-50 text-red-500",
  mobileItemInactive:
    "hover:bg-fuchsia-600 hover:text-white hover:scale-104 transition-transform duration-300 ease-out",

  // Mobile auth section
  mobileAuthContainer: "pt-2 border-t mt-2",
  mobileSignOutButton:
    "w-full py-2 cursor-pointer rounded-full border bg-linear-to-r from-fuchsia-950 via-purple-600 to-fuchsia-400 text-black font-medium  hover:scale-103 transition-transform duration-300 ease-out hover:bg-none hover:bg-fuchsia-900 active:scale-90",
  mobileLoginButton:
    "w-full cursor-pointer py-2 rounded-full border bg-linear-to-r from-fuchsia-950 via-purple-600 to-fuchsia-400 text-black font-medium  hover:scale-103 transition-transform duration-300 ease-out hover:bg-none hover:bg-fuchsia-900 text-white active:scale-90 ",

  // Indicator (for active navigation)
  indicator:
    "absolute bottom-0 left-0 h-0.5 bg-emerald-400 transition-all duration-300 ease-out rounded-full",

  // Cursor utilities
  cursorPointer: "cursor-pointer",

  // Text colors
  textGreen700: "text-green-700",
  textGray500: "text-gray-500",
  textGray700: "text-gray-700",
  textEmerald600: "text-emerald-600",
  textEmerald400: "text-emerald-400",
  textWhite: "text-white",

  // Background colors
  bgWhite: "bg-white",
  bgAmber500: "bg-amber-500",
  bgEmerald50: "bg-emerald-50",
  bgEmerald100: "bg-emerald-100",
  bgEmerald200: "bg-emerald-200",

  // Border colors
  borderGray100: "border-gray-100",
  borderEmerald100: "border-emerald-100",

  // Shadow
  shadow: "shadow",
  shadowMd: "shadow-md",
  shadowLg: "shadow-lg",
  shadowSm: "shadow-sm",
};

// assets/dummyStyles.js

// ... existing AddService styles above ...

export const heroStyles = {
  // Container styles
  container: "min-h-screen font-sans ",
  mainContainer: "flex items-center pt-8 justify-center px-4 py-5",
  section: "w-full max-w-4xl",

  // Background decoration styles
  decorativeBg: {
    container: "relative",
    blurBackground: "absolute -inset-8 -z-10 flex items-center justify-center",
    blurShape: "w-full h-44 md:h-56 rounded-3xl  blur-xl",
  },

  // Content container
  contentBox:
    " backdrop-blur border border-fuchsia-500 rounded-3xl shadow-xl p-3 md:p-3 text-center",

  // Logo/Image styles
  logoContainer: "mx-auto mt-1 mb-1 w-22 h-22 flex items-center justify-center",
  logo: "w-50 h-50 object-contain",

  // Text styles
  heading:
    "text-2xl md:text-3xl font-extrabold bg-linear-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-1",
  description: "text-gray-800 max-w-2xl mx-auto leading-relaxed mb-5",

  // Info cards styles
  infoCards: {
    container: "mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-2",
    card: "p-3 rounded-lg bg-fuchsia-100  border border-fuchsia-400 text-left",
    cardTitle:
      "font-semibold bg-linear-to-r from-fuchsia-900 via-purple-600 to-pink-500 bg-clip-text text-transparent ",
    cardText: "text-sm text-gray-800 mt-1",
  },
};

// Add to the existing dummyStyles.js file
export const serviceListStyles = {
  // Layout styles
  pageContainer: "p-4 sm:p-6 max-w-6xl font-serif mx-auto min-h-screen",

  // Header styles
  headerContainer:
    "flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4",
  headerTitle:
    "text-2xl md:text-3xl font-extrabold animate-pulse bg-gradient-to-tr from-fuchsia-700 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
  headerSubtitle: "text-sm text-zinc-800 mt-1",

  // Filter and search styles
  filterContainer:
    "flex flex-col md:flex-col items-stretch md:items-center gap-3 w-full md:w-auto",
  filterButtonsContainer:
    "inline-flex flex-wrap items-center gap-2 rounded-full border border-fuchsia-500 bg-fuchsia-100 p-1",
  filterButton:
    "px-3 py-1 cursor-pointer rounded-full text-sm transition hover:scale-[1.02] transition-trnsform duration-300 ease-in-out hover:bg-fuchsia-600 hover:text-white",
  filterButtonActive: "bg-fuchsia-700 text-white",
  filterButtonInactive: "text-zinc-800 bg-transparent",
  searchContainer: "relative w-full md:w-auto",
  searchIcon:
    "absolute inset-y-0 left-3 z-10 flex items-center pointer-events-none",
  searchIconSvg: "w-5 h-5 text-fuchsia-800",
  searchInput:
    "pl-12 pr-4 py-2 rounded-full border border-fuchsia-500 shadow-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-400 transition w-full md:w-72 bg-fuchsia-200 hover:scale-[1.02] transition-transform duration-300 hover:bg-fuchsia-300 ",

  // Grid styles
  // servicesGrid:
  //   "grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-6 items-start",

  // // Service card styles
  // serviceCard:
  //   "hover:scale-[1.02] transition-transform duration-400 ease-in-out cursor-pointer bg-linear-to-tl from-fuchsia-100 to-fuchsia-300 rounded-2xl overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl border border-fuchsia-500",
  // serviceCardContent:
  //   "flex flex-col sm:flex-row sm:items-start gap-4 p-4 cursor-pointer",

  // servicesGrid: "columns-1 xl:columns-2 gap-6 space-y-6 w-full items-start",

  // // Service card styles (Added 'break-inside-avoid inline-block' right at the beginning)
  // serviceCard:
  //   "break-inside-avoid inline-block w-full hover:scale-[1.02] transition-transform duration-400 ease-in-out cursor-pointer bg-linear-to-tl from-fuchsia-100 to-fuchsia-300 rounded-2xl overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl border border-fuchsia-500",

  // serviceCardContent:
  //   "flex flex-col sm:flex-row sm:items-start gap-4 p-4 cursor-pointer",

  // newww

  servicesGrid:
    " animate__animated animate__zoomInUp columns-1 xl:columns-2 gap-6 space-y-6 w-full items-start",

  serviceCard:
    "break-inside-avoid inline-block w-full hover:scale-[1.02] transition-transform duration-400 ease-in-out cursor-pointer bg-linear-to-tl from-fuchsia-100 to-fuchsia-300 rounded-2xl overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl border border-fuchsia-500",

  serviceCardContent:
    "flex flex-col sm:flex-row sm:items-start gap-4 p-4 cursor-pointer",

  serviceImageContainer:
    "w-full sm:w-20 h-40 sm:h-20 rounded-lg overflow-hidden bg-fuchsia-50 ring-1 ring-fuchsia-200 flex-shrink-0",
  serviceImage: "w-full h-full object-cover",
  serviceImagePlaceholder:
    "w-full h-full flex items-center justify-center text-fuchsia-400",
  serviceInfoContainer: "flex-1 min-w-0",
  serviceHeader:
    "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2",
  serviceName:
    "text-lg bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent font-bold  truncate",
  serviceDescription: "text-sm text-zinc-800 mt-1 line-clamp-2",
  servicePriceContainer: "text-left  sm:text-right mt-1  sm:mt-0",
  servicePrice: "text-md font-semibold text-zinc-700 ",
  availabilityBadge:
    "text-xs mt-1 inline-flex items-center gap-1 px-2 py-1 rounded-full",
  availabilityAvailable:
    "bg-fuchsia-100 text-emerald-700 border border-green-400",
  availabilityUnavailable: "bg-rose-50 text-rose-700 border border-rose-800",
  slotsInfo: "mt-2 flex items-center gap-2 font-bold text-sm text-zinc-700",
  chevronContainer: "pl-3 self-start sm:self-center",
  chevronIcon: "w-6 h-6 transition-transform",
  chevronOpen: "rotate-180 text-zinc-800",
  chevronClosed: "text-zinc-800",

  // Details section
  detailsContainer: "px-4 pb-4 transition-all",

  // Edit form styles
  editForm: "space-y-4",
  editImageContainer: "flex flex-col sm:flex-row gap-4",
  editImagePreview:
    "w-full sm:w-36 h-36 rounded-lg overflow-hidden bg-fuchsia-50 ring-1 ring-fuchsia-500 flex-shrink-0",
  editFormFields: "flex-1 space-y-2",
  inputBase:
    "w-full border rounded-lg px-3 py-2 outline-none transition focus:ring-2 focus:ring-fuchsia-300 focus:border-fuchsia-500 border-fuchsia-500 bg-fuchsia-200 hover:scale-[1.02] transition-transform duration-300 hover:bg-fuchsia-300 cursor-pointer",
  availabilitySelectContainer: "mt-1 flex items-center gap-2",
  availabilityLabel: "text-sm text-zinc-900",
  availabilitySelect:
    "border rounded-full cursor-pointer px-3 py-1 bg-fuchsia-200 outline-none focus:ring-1 focus:ring-emerald-400 border-fuchsia-500",
  fileInputContainer: "mt-2",
  fileInputLabel: "text-sm block mb-1  text-zinc-900",
  fileInput:
    "w-full border border-fuchsia-500 rounded-full px-4 py-2 text-sm bg-fuchsia-200 cursor-pointer file:bg-emerald-50 file:border-0 file:px-4 file:py-1 file:rounded-full file:text-zinc-700 hover:bg-fuchsia-300 focus:outline-none transition hover:scale-[1.02] transition-transform duration-300",
  textarea: "min-h-[68px]",
  textareaInstructions: "min-h-[80px]",
  formLabel: "block text-md font-bold mb-1 text-zinc-800",
  formLabelSmall: "block text-sm text-zinc-800",

  // Slots management
  slotsHeader: "flex items-center justify-between",
  addSlotButton:
    "inline-flex bg-fuchsia-400 cursor-pointer items-center gap-2 text-sm px-2 py-1 rounded-full border border-fuchsia-500 hover:scale-[1.02] transition-transform duration-300 hover:bg-fuchsia-500 active:scale-80",
  slotsContainer: "space-y-2 mt-2",
  slotRow: "flex flex-col sm:flex-row sm:items-center gap-2 w-full",
  slotDateInput:
    "border cursor-pointer bg-fuchsia-200 rounded-lg px-2 py-1 outline-none border-fuchsia-500 w-full sm:w-auto  hover:scale-[1.02] transition-transform duration-300 hover:bg-fuchsia-300",
  slotTimeContainer: "flex gap-2 items-center w-full sm:w-auto",
  slotSelect:
    "border bg-fuchsia-200 cursor-pointer rounded-lg px-2 py-1 outline-none hover:scale-[1.02] transition-transform duration-300 hover:bg-fuchsia-300 border-fuchsia-500 w-20",
  removeSlotButton:
    "px-2 py-1 rounded-full cursor-pointer border-red-700 bg-red-500 border text-sm text-white hover:scale-[1.03] transition-transform duration-300 hover:bg-red-600 active:scale-80",

  // Form action buttons
  formActions: "flex flex-col sm:flex-row items-center gap-2 justify-end",
  cancelButton:
    "px-3 py-2 rounded-full cursor-pointer border-rose-700 bg-rose-500 text-white border w-full sm:w-auto hover:scale-[1.02] transition-transform duration-300 hover:bg-rose-700 active:scale-80",
  saveButton:
    "px-3 py-2 rounded-full cursor-pointer bg-emerald-600 text-white w-full sm:w-auto hover:scale-[1.02] transition-transform duration-300 hover:bg-emerald-700 active:scale-80",

  // View mode styles
  viewSection: "space-y-3",
  viewSectionTitle: "text-md font-bold text-zinc-900",
  viewSectionContent: "text-md text-zinc-700 mt-1",
  instructionsList:
    "list-disc list-inside text-md text-zinc-900 mt-1 space-y-1",
  slotsList: "mt-2 space-y-2 text-sm text-zinc-700",
  noSlotsMessage: "text-zinc-800",
  slotItem: "flex font-bold items-center gap-3",
  slotIcon: "w-4 h-4 text-zinc-700",

  // Action buttons (view mode)
  viewActions: "flex items-center gap-2 justify-end",
  editButton:
    "inline-flex text-white bg-emerald-400  cursor-pointer items-center gap-2 px-3 py-2 rounded-full border-2 border-white hover:scale-[1.02] transitio-transform duration-300 hover:bg-emerald-500 hover:text-white ",
  removeButton:
    "inline-flex items-center bg-rose-500 text-white cursor-pointer gap-2 px-3 py-2 rounded-full border-1 border-black hover:scale-[1.02] transitio-transform duration-300 hover:bg-rose-700 ",

  // Empty state
  emptyState: "text-center text-zinc-800 mt-8",

  // Toast styles
  toastContainerTop: "fixed right-3 top-3 z-50 space-y-3",
  toastContainerBottom: "fixed right-3 bottom-3 z-50 space-y-3",
  toast: "transform transition-all",
  toastAnimated: "animate-bounce",
  toastInner: "max-w-sm px-4 py-3 rounded-lg shadow-lg border",
  toastSuccess: "bg-white border-emerald-100",
  toastError: "bg-white border-slate-100",
  toastContent: "flex items-start gap-3",
  toastIconSuccess: "text-emerald-500",
  toastIconError: "text-slate-400",
  toastIconSvg: "w-5 h-5",
  toastMessage: "flex-1 text-sm text-emerald-700",
  toastCloseButton: "text-emerald-300",
  toastCloseIcon: "w-4 h-4",

  // Text colors
  textEmerald300: "text-emerald-300",
  textEmerald400: "text-emerald-400",
  textEmerald500: "text-emerald-500",
  textEmerald600: "text-emerald-600",
  textEmerald700: "text-emerald-700",
  textRose600: "text-rose-600",
  textRose700: "text-rose-700",

  // Cursor utilities
  cursorPointer: "cursor-pointer",

  // Display utilities
  block: "block",
  hidden: "hidden",
};

// assets/dummyStyles.js - ADDING SERVICE APPOINTMENTS STYLES

// ... (existing styles remain the same)

export const serviceAppointmentsStyles = {
  container: "p-4 sm:p-6 md:p-6 font-serif",

  headerContainer:
    "flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6",
  headerTitleContainer: "min-w-0",
  headerTitle:
    "text-2xl md:text-2xl font-bold animate-pulse bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
  headerSubtitle: "text-sm text-zinc-700 mt-1",

  searchContainer: "w-full md:w-96 flex flex-col gap-2",
  searchInputWrapper: "flex items-center gap-3",
  searchLabel: "relative block w-full",
  searchIconContainer: "absolute left-3 z-10 pointer-events-none",
  searchIcon: "w-4 h-4 text-fuchsia-800",
  searchInput:
    "pl-10 pr-10 w-full rounded-full border border-fuchsia-500 bg-fuchsia-200 py-2 text-sm shadow-sm hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300 focus:outline-none focus:ring-1 focus:ring-efuchsia-400 transition-all",
  clearSearchButton: "absolute right-3 rounded-full p-1 hover:bg-fuchsia-600 ",
  clearSearchIcon: "w-4 h-4 text-zinc-800 cursor-pointer",

  statusFilterSelect:
    "text-sm px-3 py-2 cursor-pointer rounded-full bg-fuchsia-200 border border-fuchsia-500 hover:bg-fuchsia-300",
  searchInfo: "mt-2 text-xs text-zinc-700 flex items-center justify-between",
  refreshButton:
    "text-xs w-full sm:w-auto px-4 py-1 cursor-pointer rounded-full text-zinc-800 focus:active:scale-75 bg-fuchsia-200 cursor-pointer text-zinc-800 border border-fuchsia-500 hover:shadow-sm hover:scale-[1.05] transition-transform duration-300 ease-in-out hover:bg-fuchsia-300",

  loadingContainer: "  flex items-center justify-center gap-3",
  errorContainer:
    "col-span-full rounded-2xl p-4 bg-rose-50 border border-rose-100 text-rose-700",

  noResultsContainer:
    "col-span-full rounded-2xl p-8 bg-black/10  border border-fuchsia-500 shadow-sm flex items-center justify-center flex-col gap-3",
  noResultsIcon: "text-3xl text-fuchsia-600",
  noResultsText: "text-sm text-zinc-800",
  noResultsSubtext: "text-xs text-zinc-600",

  gridContainer:
    "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch",

  article:
    "group relative rounded-3xl p-1  h-full transform transition-all duration-300 hover:-translate-y-2",
  cardInner:
    "card-inner rounded-3xl animate__animated animate__zoomInUp bg-[rgba(233,217,250,1)] cursor-pointer hover:shadow-[0_0_25px_rgba(217,70,239,0.8),_0_0_25px_rgba(99,102,241,0.5)] hover:scale-105 transition-[all] duration-300 ease-in-out hover:-translate-y-1 overflow-hidden animate-conic-card backdrop-blur-lg p-5  shadow-lg h-full flex flex-col justify-between",

  cardHeader: "flex flex-col sm:flex-row sm:items-start justify-between gap-4",
  patientInfoContainer: "flex items-start gap-4 min-w-0",
  patientAvatar:
    "rounded-full w-12 h-12 flex items-center justify-center bg-fuchsia-100",
  patientAvatarIcon: "h-6 w-6 text-zinc-900",
  patientInfo: "min-w-0",
  patientName:
    "text-lg md:text-sm lg:text-sm xl:text-md whitespace-nowrap font-bold leading-tight text-zinc-900 w-full line-clamp-2",
  patientDetails: "text-sm text-fuchsia-500 mt-1",

  statusContainer: "flex flex-col items-start sm:items-end gap-2 mt-2 sm:mt-0",

  detailsContainer: "mt-4 flex flex-col gap-3 text-zinc-900",
  detailItem: "flex items-center gap-3 text-base",
  detailIcon: "w-4 h-4 text-fuchsia-800",
  detailText: "font-medium truncate",
  feesText: "font-semibold text-rose-700",
  serviceText: "mt-2 text-base text-zinc-700",
  serviceName: "font-semibold text-fuchsia-800",

  actionsContainer: "mt-4 flex items-center justify-between",
  actionsInnerContainer: "flex items-center gap-2 w-full",
  cancelButton: (isLocked) =>
    `px-3 py-1 rounded-full text-sm border ${
      isLocked
        ? "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed"
        : "bg-rose-100 text-zinc-800 border-rose-500 hover:bg-rose-500 cursor-pointer hover:shadow-sm"
    }`,

  legendContainer:
    "mt-6 p-2 rounded-lg bg-black/10 shadow-inner border border-fuchsia-500 text-sm flex flex-col sm:flex-row flex-wrap items-center gap-4",
  legendItem: "flex items-center gap-2",
  legendDot: "w-3 h-3 rounded-full",

  // StatusBadge component styles
  statusBadge: (status) => {
    const map = {
      Pending: "bg-yellow-100 text-amber-700 animate-pulse",
      Confirmed: "bg-emerald-100 text-emerald-800 animate-pulse",
      Canceled: "bg-red-100 text-rose-700 animate-pulse",
      Completed: "bg-sky-100 text-sky-900 animate-pulse",
      Rescheduled: "bg-indigo-100 text-fuchsia-700 animate-pulse",
    };
    const classes = map[status] || "bg-gray-100 text-gray-800";
    return `inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${classes}`;
  },

  // StatusSelect component styles
  statusSelect: (terminal) =>
    `text-sm cursor-pointer px-3 py-1 rounded-full border focus:outline-none transition ${
      terminal
        ? "bg-gray-50 text-gray-400 cursor-not-allowed border-gray-200"
        : "bg-fuchsia-100 text-zinc-900 border-fuchsia-600 hover:bg-fuchsia-300 cursor-pointer"
    }`,

  // RescheduleButton component styles
  rescheduleButton: (terminal) =>
    `text-sm px-3 py-1 rounded-full cursor-pointer border transition ${
      terminal
        ? "bg-zinc-100 text-zinc-400 border-zinc-500 cursor-not-allowed"
        : "bg-fuchsia-100 text-zinc-800 border-fuchsia-600 hover:bg-fuchsia-300 cursor-pointer active:scale-85"
    }`,
  rescheduleEditContainer:
    "flex flex-col sm:flex-row xl:flex-col md:flex-col md:items-end gap-2 bg-fuchsia-100 p-2 rounded-md shadow-sm",
  rescheduleDateInput:
    "text-sm px-3 py-1 w-full sm:w-auto text-zinc-800 border border-fuchsia-500 rounded-full",
  rescheduleTimeInput:
    "text-sm px-3 py-1 w-full sm:w-auto text-zinc-800 border border-fuchsia-500 rounded-full",
  rescheduleActions: "flex gap-2 w-full sm:w-auto",
  rescheduleSaveButton:
    "flex-1 sm:flex-none px-3 py-1 bg-green-600 hover:bg-green-700 cursor-pointer text-white border-emerald-800 rounded-full text-sm",
  rescheduleCancelButton:
    "flex-1 sm:flex-none px-3 py-1 bg-rose-400 hover:bg-rose-600 border text-sm cursor-pointer border-rose-600 rounded-full",

  // Toast component styles
  toastContainer: "fixed top-4 right-3 sm:right-4 z-50 flex flex-col gap-3",
  toast:
    "max-w-xs w-full rounded-lg shadow-lg px-4 py-3 border-l-4 border-emerald-400 bg-white/95 backdrop-blur-sm",
  toastContent: "flex items-start gap-3",
  toastSpinner: "h-5 w-5 animate-spin text-emerald-600",
  toastText: "flex-1",
  toastTitle: "font-semibold text-sm",
  toastMessage: "text-xs text-gray-600",
  toastCloseButton: "text-gray-400 hover:text-gray-700",

  // Animation styles
  animatedBorderStyle: `
    .animated-border { position: relative; }
    .animated-border::before {
      content: '';
      position: absolute;
      inset: -1px;
      z-index: 0;
      border-radius: 1rem;
      padding: 1px;
      background: linear-gradient(90deg, rgba(16,185,129,0.12), rgba(236,253,245,0.10), rgba(16,185,129,0.12));
      background-size: 200% 100%;
      filter: blur(8px);
      opacity: 0.95;
      transition: opacity .3s ease;
      animation: shift 6s linear infinite;
    }
    .animated-border .card-inner { position: relative; z-index: 1; }
    @keyframes shift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
  `,
};

// assets/dummyStyles.js

// ... existing styles above ...

export const serviceDashboardStyles = {
  // Container styles
  container: "min-h-screen font-serif p-4 sm:p-6",
  innerContainer: "max-w-7xl mx-auto",

  // Header styles
  header: {
    container:
      "flex flex-col sm:flex-row items-start sm:items-center md:items-center justify-between mb-6 gap-3 md:gap-6 lg:gap-3",
    title:
      "text-2xl md:text-3xl font-bold animate-pulse bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
    subtitle: "text-sm text-zinc-800 animate__animated animate__fadeInLeftBig",
  },

  // Refresh button styles
  refresh: {
    container: "mt-3 sm:mt-0 flex items-center gap-3",
    countText: "text-xs text-zinc-800",
    button: (hasServicesProp) =>
      `px-3 py-1 rounded-full text-sm ${
        hasServicesProp
          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
          : " focus:active:scale-75 bg-fuchsia-200 cursor-pointer text-zinc-800 border border-fuchsia-500 hover:shadow-sm hover:scale-[1.02] transition-transform duration-300 ease-in-out hover:bg-fuchsia-300"
      }`,
  },

  // Stat cards grid
  statGrid:
    "p-4 animate__animated animate__fadeInRightBig grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6",

  // Search bar styles
  search: {
    container: "mb-6 flex justify-start",
    inputContainer:
      "flex items-center gap-2  px-4 py-2 rounded-full shadow-sm border border-fuchsia-200 bg-fuchsia-200 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-fuchsia-500 w-full hover:scale-103 transition-transform duration-300 ease-in-out hover:bg-fuchsia-300 w-full sm:w-64",
    input: "w-full text-sm outline-none",
  },

  // Table styles
  table: {
    container:
      "animate__animated animate__fadeInUpBig rounded-2xl shadow-sm overflow-hidden bg-fuchsia-200 border-b border-transparent",
    headerMd:
      "hidden md:grid lg:hidden grid-cols-5 bg-fuchsia-200 items-center gap-6 px-4 py-3 text-sm text-zinc-800 bg-linear-to-t from-fuchsia-400 to-purple-400",
    headerLg:
      "hidden lg:grid md:text-xs lg:text-xs xl:text-md bg-fuchsia-200 grid-cols-12 items-center gap-4 px-4 py-3 text-sm text-gray-800 bg-linear-to-b from-fuchsia-400  to-purple-400",
    headerText: "text-center text-xs font-medium",
    headerTextLg: (span) => `col-span-${span} text-center text-xs font-medium`,
    body: "divide-y divide-transparent min-w-full",
    row: "px-4 py-4 font-serif hover:shadow-md transition cursor-pointer bg-fuchsia-100 md:bg-transparent hover:scale-[1.02] transition-transform duration-300 ease-in-out hover:bg-fuchsia-300",

    // Tablet view
    tabletView: "hidden md:grid lg:hidden grid-cols-5 items-center gap-6",
    tabletImage:
      "w-10 h-10 rounded-lg overflow-hidden bg-fuchsia-200 ring-1 ring-fuchsia-500",
    tabletTextContainer: "min-w-0",
    tabletServiceName:
      "text-sm font-medium bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent whitespace-nowrap",
    tabletPrice: "text-xs text-gray-500",
    tabletCell: "text-center text-sm",

    // Desktop view
    desktopView: "hidden lg:grid grid-cols-12 items-center gap-4",
    desktopImage:
      "w-16 h-16 rounded-xl overflow-hidden ring-1 ring-fuchsia-500 bg-fuchsia-100",
    desktopServiceName:
      "font-semibold md:text-xs lg:text-lg xl:text-lg bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-700 bg-clip-text text-transparent",
    desktopCell: (span) => `col-span-${span}`,
    desktopCenterCell: (span) => `col-span-${span} text-center`,

    // Mobile view
    mobileView: "md:hidden flex flex-col gap-3 ",
    mobileImage:
      "w-14 h-14 rounded-lg overflow-hidden bg-fuchsia-300 ring-1 ring-fuchsia-500",
    mobileServiceHeader: "flex items-center justify-between gap-3",
    mobileServiceName:
      "font-semibold text-xs bg-gradient-to-r from-fuchsia-900 via-voilet-600 to-pink-500 bg-clip-text text-transparent",
    mobileStatsContainer: "mt-2 flex flex-wrap gap-2 text-xs text-zinc-800",
    mobileStatItem: (color = "emerald") =>
      `flex items-center gap-2 bg-fuchsia-50 px-2 py-1 rounded-full ring-1 ring-fuchsia-300`,
  },

  // Loading/Error states
  states: {
    loading: "px-4 py-6 text-center text-zinc-600",
    error: "px-4 py-6 text-center text-rose-600",
    empty: "px-4 py-6 text-center text-zinc-600",
  },

  // Show more button
  showMore: {
    container: "px-6 py-4 border-t border-fuchsia-500 flex justify-center",
    button:
      "px-4 py-2 rounded-full cursor-pointer bg-fuchsia-200 border border-fuchsia-500 shadow-sm hover:bg-fuchsia-300 transition",
  },

  // StatCard component styles
  statCard: {
    container:
      "rounded-full  shadow-sm border border-black p-4 gap-4 flex items-center",
    iconContainer:
      "w-12 h-12 rounded-full bg-white flex items-center justify-center text-zinc-700",
    label: "text-sm text-white",
    value: "text-xl font-semibold text-zinc-950",
  },
};
