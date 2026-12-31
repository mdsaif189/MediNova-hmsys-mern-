import React, { useState, useEffect, useRef } from "react"; // FIX: added useRef
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Send,
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Pill,
  Sparkles,
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// ==========================================
// CONSTANTS & API CONFIGURATION
// ==========================================
const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api";
const APPOINTMENT_API = "https://medinova-backenddd-j54a.onrender.com/api/appointments";
const SPRING_TRANSITION = { type: "spring", stiffness: 320, damping: 10 };

const PatientMedicine = () => {
  const params = useParams();
  const doctorId = params.id || params.doctorId || localStorage.getItem("doctorId");
  // const doctorId = params.id;

  // ==========================================
  // STATES
  // ==========================================
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false); // FIX: prevent duplicate email sends
  const [logoError, setLogoError] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 50;

  // Prescription Cart & Patient Info
  const [selectedMedicines, setSelectedMedicines] = useState([]);
  const [globalFrequency, setGlobalFrequency] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");

  // Doctor Details
  const [doctorInfo, setDoctorInfo] = useState({
    name: "Dr. Medinova, M.D.",
    specialization: "Senior Consultant & Full Stack Health Informatics",
    address: "123 Health Avenue, Medical District, Prayagraj",
    timings: "Mon - Sat: 09:00 AM - 05:00 PM",
  });

  const logoDataUrlRef = useRef(null); // FIX: preload logo once into Base64/DataURL

  // Toast State
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(
      () => setToast({ show: false, type: "success", message: "" }),
      3000,
    );
  };

  // ==========================================
  // DATA FETCHING & EFFECTS
  // ==========================================
  useEffect(() => { // FIX: preload /logo1.png so buildPDF never hits a broken path synchronously
    let active = true;
    fetch("/logo1.png")
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!blob || !active) return;
        const reader = new FileReader();
        reader.onloadend = () => {
          if (active && typeof reader.result === "string") {
            logoDataUrlRef.current = reader.result;
          }
        };
        reader.readAsDataURL(blob);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const fetchMedicines = async (page = 1) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE}/medicines/all?page=${page}&limit=${limit}`,
      );
      const result = await response.json();

      if (result.success) {
        setMedicines(result.data || []);
        if (result.pagination) {
          setTotalPages(result.pagination.totalPages || 1);
          setTotalItems(result.pagination.totalItems || 0);
          setCurrentPage(result.pagination.currentPage || page);
        }
      }
    } catch (error) {
      console.error("Failed to fetch medicines:", error);
      showToast("error", "Failed to load inventory from server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines(currentPage);
  }, [currentPage]);

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const token =
          localStorage.getItem("token") || localStorage.getItem("doctorToken");
        const activeDoctorId = doctorId || localStorage.getItem("doctorId");

        const endpoints = activeDoctorId
          ? [
              `${API_BASE}/doctor/${activeDoctorId}`,
              `${API_BASE}/doctors/${activeDoctorId}`,
            ]
          : [`${API_BASE}/doctor/profile`, `${API_BASE}/doctors/profile`];

        let docObj = null;

        for (const endpoint of endpoints) {
          try {
            const res = await fetch(endpoint, {
              headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                "Content-Type": "application/json",
              },
            });

            if (res.ok) {
              const data = await res.json();
              docObj =
                data.doctor || data.profile || data.data || data.user || data;
              if (
                docObj &&
                (docObj.name || docObj.doctorName || docObj.fullName)
              ) {
                break;
              }
            }
          } catch (innerErr) {
            console.log(`Endpoint failed, trying next...`);
          }
        }

        if (docObj) {
          setDoctorInfo({
            name:
              docObj.name ||
              docObj.doctorName ||
              docObj.fullName ||
              "Dr. Assigned Doctor",
            specialization:
              docObj.specialization ||
              docObj.department ||
              docObj.speciality ||
              "General Practitioner",
            address:
              docObj.address ||
              docObj.hospitalAddress ||
              "123 Health Avenue, Medical District, Prayagraj",
            timings:
              docObj.timings ||
              docObj.workingHours ||
              "Mon - Sat: 09:00 AM - 05:00 PM",
          });
        }
      } catch (err) {
        console.error("Failed to fetch doctor profile:", err);
      }
    };

    fetchDoctorProfile();

    const fetchActiveCompletedPatient = async () => {
      try {
        const storedEmail = localStorage.getItem("currentPatientEmail");
        const storedName = localStorage.getItem("currentPatientName");
        const storedPhone = localStorage.getItem("currentPatientPhone");

        if (storedEmail) setPatientEmail(storedEmail);
        if (storedName) setPatientName(storedName);
        if (storedPhone) setPatientPhone(storedPhone);

        const res = await fetch(`${APPOINTMENT_API}/status/completed`);
        if (!res.ok) return;
        const data = await res.json();

        const activePatient =
          data.patient ||
          data.appointment ||
          (Array.isArray(data.appointments) ? data.appointments[0] : null);

        if (data.success && activePatient) {
          setPatientName(
            activePatient.name || activePatient.patientName || storedName || "",
          );
          setPatientEmail(
            activePatient.email || activePatient.patientEmail || storedEmail || "",
          );
          setPatientPhone(
            activePatient.phone || activePatient.patientPhone || storedPhone || "",
          );
        }
      } catch (err) {
        console.log("Using cached session patient data.");
      }
    };

    fetchActiveCompletedPatient();
  }, [doctorId]);

  // ==========================================
  // CART & PRESCRIPTION HANDLERS
  // ==========================================
  const handleSelectMedicine = (med) => {
    const medId = med._id || med.id;
    const exists = selectedMedicines.find(
      (item) => (item._id || item.id) === medId,
    );

    const resolvedName =
      med.medicineName || med.name || med.title || "Unknown Medicine";
    const resolvedDosage = med.dosage || "625mg";
    const resolvedFormula = med.formula || "N/A";
    const resolvedExpiry = med.expiryDate
      ? med.expiryDate.split("T")[0]
      : "N/A";

    if (!exists) {
      setSelectedMedicines([
        ...selectedMedicines,
        {
          ...med,
          id: medId,
          displayName: resolvedName,
          formula: resolvedFormula,
          customDosage: resolvedDosage,
          frequencyFormat: "1-0-1",
          durationDays: "15",
          timing: "After Meal",
          medicineNote: "",
          expiryDate: resolvedExpiry,
        },
      ]);
      showToast("success", `Added ${resolvedName} to prescription`);
    } else {
      showToast("error", "Medicine already in prescription cart");
    }
  };

  const handleRemove = (id) => {
    setSelectedMedicines(
      selectedMedicines.filter((item) => (item._id || item.id) !== id),
    );
  };

  const handleCartChange = (id, field, value) => {
    setSelectedMedicines(
      selectedMedicines.map((item) =>
        (item._id || item.id) === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  // Filter logic
  const filteredMedicines = medicines.filter((med) => {
    const searchTerm = search.toLowerCase();
    const expiryYear = med.expiryDate
      ? new Date(med.expiryDate).getFullYear().toString()
      : "";
    const nameField = med.medicineName || med.name || "";

    return (
      nameField.toLowerCase().includes(searchTerm) ||
      med.formula?.toLowerCase().includes(searchTerm) ||
      med.batchNumber?.toLowerCase().includes(searchTerm) ||
      med.dosage?.toLowerCase().includes(searchTerm) ||
      med.stockQuantity?.toString().includes(searchTerm) ||
      med.strips?.toString().includes(searchTerm) ||
      med.price?.toString().includes(searchTerm) ||
      expiryYear.includes(searchTerm)
    );
  });

  // ==========================================
  // ULTRA-PREMIUM 3D LAYERED PDF GENERATION
  // ==========================================
  const buildPDF = (cartItems) => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 12;

    // 1. ULTRA-LUXURY 3D/METALLIC GRADIENT HEADER BANNER
    const headerHeight = 30;
    const gradSteps = 35;
    const stepHeight = headerHeight / gradSteps;
    for (let i = 0; i < gradSteps; i++) {
      const ratio = i / gradSteps;
      const r = Math.round(30 + ratio * (150 - 30));
      const g = Math.round(27 + ratio * (40 - 27));
      const b = Math.round(185 + ratio * (220 - 185));
      doc.setFillColor(r, g, b);
      doc.rect(0, i * stepHeight, pageWidth, stepHeight + 0.2, "F");
    }

    doc.setFillColor(233, 213, 255);
    doc.rect(0, 0, pageWidth, 4, "F");

    doc.setFillColor(216, 180, 254);
    doc.rect(0, headerHeight, pageWidth, 1.5, "F");

    if (logoDataUrlRef.current) { // FIX: use preloaded DataURL logo instead of risky inline addImage("/logo1.png")
      doc.addImage(logoDataUrlRef.current, "PNG", margin, 5, 19, 19);
    } else {
      doc.setFillColor(124, 58, 237);
      doc.roundedRect(margin, 5, 19, 19, 3, 3, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(255, 255, 255);
      doc.text("M", margin + 6, 17.5);
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(255, 255, 255);
    doc.text("MEDINOVA", 35, 14);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6);
    doc.setTextColor(233, 213, 255);
    doc.text("NEXT-GEN CLINICAL HEALTHCARE & PHARMACY SUITE", 35, 19);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(255, 255, 255);
    doc.text(doctorInfo.address, pageWidth - margin, 9.5, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(226, 232, 240);
    doc.text(doctorInfo.timings, pageWidth - margin, 14, { align: "right" });

    doc.setFont("helvetica", "bold");
    doc.setTextColor(216, 180, 254);
    doc.text(
      `Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}`,
      pageWidth - margin,
      19,
      { align: "right" },
    );

    // 2. DOCTOR NAME & SPECIALIZATION
    const doctorFullName = `Dr. ${doctorInfo.name.replace(/^Dr\.\s*/i, "")}`;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12.5);
    doc.setTextColor(67, 56, 202);
    doc.text(doctorFullName, margin, 37);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(doctorInfo.specialization, margin, 42);

    // 3. ELEGANT CLEAN PATIENT RECORD CARD WITH RESTORED DAYS
    doc.setFillColor(245, 243, 255);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin, 45, pageWidth - margin * 2, 23, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(109, 40, 217);
    doc.text("PATIENT INFORMATION RECORD", margin + 5, 51);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Patient Name:", margin + 5, 58);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    doc.text(patientName || "Walk-in Patient", margin + 26, 58);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(71, 85, 105);
    doc.text("Phone:", margin + 70, 58);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    doc.text(patientPhone || "N/A", margin + 80, 58);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(71, 85, 105);
    doc.text("Email:", margin + 115, 58);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    doc.text(patientEmail || "N/A", margin + 125, 58, { maxWidth: 38 }); // FIX: prevent long email from overlapping Days

    doc.setFont("helvetica", "bold");
    doc.setTextColor(71, 85, 105);
    doc.text("Days:", margin + 165, 58);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    const representativeDays =
      cartItems.length > 0 ? cartItems[0].durationDays || "15" : "15";
    doc.text(`${representativeDays} Days`, margin + 175, 58);

    if (globalFrequency) {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(109, 40, 217);
      doc.text("Clinical Notes:", margin + 5, 65);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(22, 163, 74);
      doc.text(globalFrequency, margin + 26, 65);
    }

    // 4. STYLIZED PRESCRIPTION TABLE WITH SMALLER Rx SYMBOL ALIGNED ON THE SAME LINE
    const tableStartY = 73;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(109, 40, 217);
    doc.text("Rx", margin, tableStartY - 3.5);

    const tableRows = (cartItems || []).map((med, index) => {
      const rawName =
        med.displayName || med.medicineName || med.name || "Unknown Medicine";
      const rawDosage = med.customDosage || med.dosage || "";
      const medNameWithDosage = rawDosage
        ? `${rawName}  -  ${rawDosage}`
        : rawName;

      const timingText = med.medicineNote
        ? `${med.timing || "After Meal"}\n\nNote: ${med.medicineNote}`
        : `${med.timing || "After Meal"}`;

      return [
        index + 1,
        medNameWithDosage,
        med.formula || "N/A",
        med.frequencyFormat || "1-0-1",
        timingText,
        `${med.durationDays || "15"} Days`,
      ];
    });

    autoTable(doc, {
      startY: tableStartY,
      head: [
        [
          "#",
          "MEDICINE NAME",
          "FORMULA / SALT",
          "DOSAGE (M-A-N)",
          "TIMING",
          "DURATION",
        ],
      ],
      body: tableRows,
      theme: "grid",
      headStyles: {
        fillColor: [109, 40, 217],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 7.5,
        halign: "center",
        cellPadding: 4.5,
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [15, 23, 42],
        cellPadding: 4,
      },
      alternateRowStyles: {
        fillColor: [250, 245, 255],
      },
      styles: {
        valign: "middle",
        fillColor: [255, 255, 255],
        lineColor: [221, 214, 254],
        lineWidth: 0.25,
      },
      // columnStyles: { // FIX: rebalanced widths to avoid 4 units overflow warnings
      //   0: { cellWidth: 8, halign: "center", fontStyle: "bold", textColor: [109, 40, 217] },
      //   1: { cellWidth: 46, fontStyle: "bold", textColor: [67, 56, 202] },
      //   2: { cellWidth: 38, fontStyle: "bold", textColor: [30, 41, 59] },
      //   3: { cellWidth: 30, halign: "center", fontStyle: "bold", textColor: [100, 100, 100] },
      //   4: { cellWidth: 34, halign: "center" },
      //   5: { cellWidth: 28, halign: "center", fontStyle: "bold", textColor: [71, 85, 105] },
      // },

     tableWidth: pageWidth - margin * 2, // 186mm exact
      margin: { left: margin, right: margin },
      columnStyles: {
        0: { cellWidth: 8, halign: "center", fontStyle: "bold", textColor: [109, 40, 217] },
        1: { cellWidth: 42, fontStyle: "bold", textColor: [67, 56, 202] },
        2: { cellWidth: 36, fontStyle: "bold", textColor: [30, 41, 59] },
        3: { cellWidth: 28, halign: "center", fontStyle: "bold", textColor: [100, 100, 100] },
        4: { cellWidth: 36, halign: "center" },
        5: { cellWidth: 26, halign: "center", fontStyle: "bold", textColor: [71, 85, 105] },
      },
      
      didDrawCell: (data) => {
        if (data.section === "body" && data.column.index === 4) {
          const cellText = data.cell.text.join("\n");
          if (cellText.includes("Note:")) {
            const parts = cellText.split("\n\nNote:");
            if (parts.length > 1) {
              const { x, y, width, height } = data.cell;
              const padding = data.cell.padding("top");

              doc.setFillColor(255, 255, 255);
              if (data.row.index % 2 === 1) {
                doc.setFillColor(250, 245, 255);
              }
              doc.rect(x, y, width, height, "F");

              doc.setFont("helvetica", "normal");
              doc.setFontSize(8);
              doc.setTextColor(15, 23, 42);
              const textX = x + width / 2;
              const timingY = y + padding + 3;
              doc.text(parts[0], textX, timingY, { align: "center" });

              doc.setFont("helvetica", "bold");
              doc.setFontSize(7.5);
              doc.setTextColor(220, 38, 38);
              doc.text(`Note:${parts[1]}`, textX, timingY + 6.5, {
                align: "center",
              });
            }
          }
        }
      },
      didDrawPage: (data) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(109, 40, 217);
        doc.text("Rx", margin, data.settings.startY - 3.5);
      },
    });

    // 5. FOOTER & AUTHORIZED SIGNATURE SECTION
    const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 14 : 125;
    const signatureY = finalY > pageHeight - 28 ? pageHeight - 20 : finalY;

    doc.setFillColor(248, 245, 255);
    doc.rect(0, pageHeight - 9, pageWidth, 9, "F");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(148, 163, 184);
    doc.text(
      "Medinova Healthcare Suite — Digitally Authenticated E-Prescription. Please consult physician before modifying dosage.",
      margin,
      pageHeight - 3.5,
    );

    doc.setFont("helvetica", "italic");
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Verified Medical Practitioner",
      pageWidth - margin,
      signatureY - 8,
      { align: "right" },
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(doctorFullName, pageWidth - margin, signatureY, {
      align: "right",
    });

    doc.setDrawColor(147, 51, 234);
    doc.setLineWidth(0.4);
    doc.line(
      pageWidth - 50,
      signatureY - 3,
      pageWidth - margin,
      signatureY - 3,
    );

    return doc;
  };


  
  const handleOpenPDFPreview = () => {
    if (selectedMedicines.length === 0) {
      showToast("error", "Prescription cart is empty. Add medicines first.");
      return;
    }
    try {
      const doc = buildPDF(selectedMedicines);
      const pdfBlob = doc.output("blob");
      const pdfUrl = URL.createObjectURL(pdfBlob);
      window.open(pdfUrl, "_blank", "noopener,noreferrer"); // FIX: safer tab open
      setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000); // FIX: release blob URL memory
      showToast("success", "Prescription generated and opened for review!");
    } catch (err) {
      console.error("PDF Preview Error:", err);
      showToast("error", "Failed to generate prescription preview.");
    }
  };


  const handleSendEmail = async () => {
  if (sending) return; // FIX: guard against double-click
  if (!patientEmail.trim()) {
    showToast("error", "Please provide a patient email address.");
    return;
  }
  if (selectedMedicines.length === 0) {
    showToast("error", "Prescription cart is empty.");
    return;
  }

  setSending(true);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    const doc = buildPDF(selectedMedicines);
    const pdfBase64 = doc.output("datauristring");
    const token =
      localStorage.getItem("token") || localStorage.getItem("doctorToken");

    const formattedMedicines = selectedMedicines.map((med) => ({ // FIX: normalized payload for backend
      medicineId: med._id || med.id,
      name: med.displayName || med.medicineName || med.name,
      formula: med.formula || "N/A",
      dosage: med.customDosage || med.dosage || "",
      frequencyFormat: med.frequencyFormat || "1-0-1",
      durationDays: med.durationDays || "15",
      timing: med.timing || "After Meal",
      note: med.medicineNote || "",
    }));

    const response = await fetch(`${API_BASE}/prescriptions/send`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}), // FIX: send auth token if present
      },
      body: JSON.stringify({
        doctorId,
        email: patientEmail.trim(),
        name: patientName.trim(),
        phone: patientPhone.trim(),
        medicines: formattedMedicines,
        frequency: globalFrequency,
        pdfData: pdfBase64,
      }),
    });

    const rawText = await response.text();
    let result = {};
    try {
      result = rawText ? JSON.parse(rawText) : {};
    } catch {
      result = { success: false, message: rawText || `HTTP ${response.status}` };
    }

    if (response.ok && result.success) {
      showToast("success", "Prescription sent to patient email & portal!");
    } else {
      console.error("Send failed:", response.status, result);
      showToast(
        "error",
        result.message || `Failed to transmit prescription (${response.status}).`,
      );
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      showToast("error", "Request timed out. Server is taking too long.");
    } else {
      console.error("Email send error:", error);
      showToast("error", "Server communication error.");
    }
  } finally {
    clearTimeout(timeoutId);
    setSending(false);
  }
};



  

  // const handleSendEmail = async () => {
  //   if (sending) return; // FIX: guard against double-click
  //   if (!patientEmail.trim()) {
  //     showToast("error", "Please provide a patient email address.");
  //     return;
  //   }
  //   if (selectedMedicines.length === 0) {
  //     showToast("error", "Prescription cart is empty.");
  //     return;
  //   }

  //   setSending(true);
  //   try {
  //     const doc = buildPDF(selectedMedicines);
  //     const pdfBase64 = doc.output("datauristring");
  //     const token =
  //       localStorage.getItem("token") || localStorage.getItem("doctorToken");

  //     const formattedMedicines = selectedMedicines.map((med) => ({ // FIX: normalized payload for backend
  //       medicineId: med._id || med.id,
  //       name: med.displayName || med.medicineName || med.name,
  //       formula: med.formula || "N/A",
  //       dosage: med.customDosage || med.dosage || "",
  //       frequencyFormat: med.frequencyFormat || "1-0-1",
  //       durationDays: med.durationDays || "15",
  //       timing: med.timing || "After Meal",
  //       note: med.medicineNote || "",
  //     }));

  //     const response = await fetch(`${API_BASE}/prescriptions/send`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         ...(token ? { Authorization: `Bearer ${token}` } : {}), // FIX: send auth token if present
  //       },
  //       body: JSON.stringify({
  //         doctorId,
  //         email: patientEmail.trim(),
  //         name: patientName.trim(),
  //         phone: patientPhone.trim(),
  //         medicines: formattedMedicines,
  //         frequency: globalFrequency,
  //         pdfData: pdfBase64,
  //       }),
  //     });

  //     const result = await response.json();
  //     if (response.ok && result.success) {
  //       showToast("success", "Prescription sent to patient email & portal!");
  //     } else {
  //       showToast(
  //         "error",
  //         result.message || "Failed to transmit prescription.",
  //       );
  //     }
  //   } catch (error) {
  //     console.error("Email send error:", error);
  //     showToast("error", "Server communication error.");
  //   } finally {
  //     setSending(false);
  //   }
  // };

  // ==========================================
  // RENDER COMPONENT
  // ==========================================
  return (
    <div className="min-h-screen bg-black/3 p-4 md:p-8 font-sans">
      {/* 1. COMPACT VIBRANT HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-900 via-fuchsia-700 to-indigo-600 p-3 px-6 rounded-2xl shadow-xl border border-purple-500/30 mb-6 flex flex-wrap gap-4 items-center justify-between text-white relative overflow-hidden"
      >
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-800/90 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center gap-3 relative z-10">
          <div className="p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner w-8 h-8 flex items-center justify-center shrink-0">
            {!logoError ? ( // FIX: React-controlled logo fallback
              <img
                src="/logo1.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <Stethoscope size={16} className="text-fuchsia-300" />
            )}
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-wide bg-gradient-to-r from-white via-fuchsia-200 to-purple-300 bg-clip-text text-transparent flex items-center gap-2">
              MEDINOVA{" "}
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-fuchsia-500/30 border border-fuchsia-400/40 text-fuchsia-200">
                Portal
              </span>
            </h1>
            <p className="text-[15px] text-fuchsia-400 font-medium">
              {doctorInfo.name} <span className="text-zinc-900 mx-1">•</span>{" "}
              <span className="italic text-purple-200">
                {doctorInfo.specialization}
              </span>
            </p>
          </div>
        </div>

        {/* Patient Form Input Controls */}
        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <div className="flex flex-col">
            <motion.input
              whileHover={{ scale: 1.03 }}
              transition={SPRING_TRANSITION}
              type="text"
              placeholder="Patient Name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-32 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
            />
          </div>

          <div className="flex flex-col">
            <motion.input
              whileHover={{ scale: 1.03 }}
              transition={SPRING_TRANSITION}
              type="text"
              placeholder="Phone Number"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-32 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
            />
          </div>

          <div className="flex flex-col">
            <motion.input
              whileHover={{ scale: 1.03 }}
              transition={SPRING_TRANSITION}
              type="email"
              placeholder="Patient Email"
              value={patientEmail}
              onChange={(e) => setPatientEmail(e.target.value)}
              className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-36 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
            />
          </div>

          <div className="flex items-center gap-2 ml-1">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenPDFPreview}
              className="flex items-center gap-1.5 bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-600 hover:to-purple-700 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-lg shadow-purple-900/40 border border-fuchsia-400/30 transition-all cursor-pointer"
            >
              <FileText size={13} /> Review PDF
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              disabled={sending} // FIX: disable while request is in-flight
              onClick={handleSendEmail}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl font-bold text-xs shadow-lg shadow-emerald-900/40 border border-emerald-400/30 transition-all cursor-pointer"
            >
              <Send size={13} /> {sending ? "Sending..." : "Send"}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* 2. MAIN BODY SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Medicine Inventory Catalog */}
        <motion.div
          whileHover={{ boxShadow: "0 0 25px rgba(168, 85, 247, 1)" }} // FIX: removed hover scale jitter on big card
          transition={SPRING_TRANSITION}
          className="lg:col-span-2 bg-black/20 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-purple-950 border border-purple-500 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-200/40 to-transparent rounded-bl-full pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold tracking-wider text-purple-950 uppercase flex items-center gap-2">
                <Pill size={16} className="text-fuchsia-600" /> Medicine
                Inventory Catalog
              </h2>
              <span className="text-[11px] font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60">
                Click row to add
              </span>
            </div>

            <div className="relative mb-5">
              <Search
                className="absolute left-4 top-3.5 text-purple-400"
                size={17}
              />
              <motion.input
                whileHover={{ scale: 1.02 }}
                type="text"
                placeholder="Search inventory by medicine name, formula, dosage, stock or price..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-200/80 outline-none text-zinc-800 text-xs font-medium hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
              />
            </div>

            <div className="overflow-x-auto min-h-[400px] rounded-2xl border border-black/30 shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-900 to-fuchsia-900 text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="p-3.5 pl-4">Medicine Name</th>
                    <th className="p-3.5">Formula</th>
                    <th className="p-3.5">Dosage</th>
                    <th className="p-3.5">Expiry</th>
                    <th className="p-3.5 pr-4">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-12 text-purple-400 font-medium animate-pulse"
                      >
                        Loading database inventory...
                      </td>
                    </tr>
                  ) : filteredMedicines.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-12 text-purple-400 font-medium"
                      >
                        No matching medicines found in catalog.
                      </td>
                    </tr>
                  ) : (
                    filteredMedicines.map((med, index) => {
                      const rowBgClass =
                        index % 2 === 0
                          ? "bg-fuchsia-100/90 hover:bg-fuchsia-300"
                          : "bg-fuchsia-300/80 hover:bg-fuchsia-400";

                      return (
                        <tr
                          key={med._id || med.id}
                          onClick={() => handleSelectMedicine(med)}
                          className={`border-b border-fuchsia-200/60 cursor-pointer transition-all text-xs group ${rowBgClass}`}
                        >
                          <td className="p-3.5 pl-4 font-bold text-purple-950 group-hover:text-purple-900">
                            {med.medicineName || med.name}
                          </td>
                          <td className="p-3.5 text-purple-950 font-bold">
                            {med.formula || "N/A"}
                          </td>
                          <td className="p-3.5 text-purple-950 font-semibold">
                            {med.dosage}
                          </td>
                          <td className="p-3.5 text-purple-900/80 font-medium">
                            {med.expiryDate
                              ? med.expiryDate.split("T")[0]
                              : "N/A"}
                          </td>
                          <td className="p-3.5 pr-4">
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 text-[10px]">
                              {med.stockQuantity} in stock
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Controls */}
          {!loading && totalPages > 0 && (
            <div className="flex items-center justify-between border-t border-purple-300 pt-4 mt-5">
              <span className="text-sm text-purple-900 font-bold">
                Total Catalog Items:{" "}
                <strong className="text-purple-950">{totalItems}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  className="p-2 rounded-xl hover:scale-[1.02] transition-transform duration-300 border border-purple-800 bg-purple-100 text-purple-900 hover:bg-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-bold text-purple-950 px-3 py-1 bg-purple-50 rounded-xl border border-purple-900">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  className="p-2 hover:scale-[1.02] transition-transform duration-300 rounded-xl border border-purple-800 bg-purple-50/50 text-purple-900 hover:bg-purple-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Right Side: Prescription Cart & Global Clinical Notes */}
        <motion.div
          whileHover={{ boxShadow: "0 0 25px rgba(168, 85, 247, 1)" }} // FIX: removed hover scale jitter on big card
          transition={SPRING_TRANSITION}
          className="bg-black/20 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-purple-950 border border-purple-500 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold tracking-wider text-purple-950 uppercase flex items-center gap-2">
                <FileText size={16} className="text-fuchsia-600" /> Prescription
                Cart
              </h2>
              <span className="text-xs font-extrabold text-fuchsia-600 bg-fuchsia-100 px-2.5 py-0.5 rounded-full border border-fuchsia-300">
                {selectedMedicines.length} items
              </span>
            </div>

            {/* Global Frequency / Clinical Note Input */}
            <div className="mb-4">
              <label className="block text-[11px] font-bold text-purple-950 uppercase tracking-wide mb-1">
                Global Clinical Notes / Frequency
              </label>
              <input
                type="text"
                placeholder="e.g. Take for 5 days with warm water..."
                value={globalFrequency}
                onChange={(e) => setGlobalFrequency(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 outline-none text-xs text-purple-950 placeholder-purple-400 font-medium hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
              />
            </div>

            {/* Selected Items List */}
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {selectedMedicines.length === 0 ? (
                <div className="text-center py-16 text-purple-400 border-2 border-dashed border-purple-200/60 rounded-2xl bg-purple-50/30">
                  <Pill size={32} className="mx-auto mb-2 opacity-40" />
                  <p className="text-xs font-bold text-purple-900">
                    Cart is empty
                  </p>
                  <p className="text-[11px] text-purple-600">
                    Click items from inventory to add
                  </p>
                </div>
              ) : (
                selectedMedicines.map((item) => {
                  const itemId = item._id || item.id;
                  return (
                    <motion.div
                      key={itemId}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-3.5 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-purple-50 border border-purple-200 shadow-md relative group hover:border-purple-400 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="text-xs font-extrabold text-purple-950">
                            {item.displayName}
                          </h4>
                          <p className="text-[10px] text-purple-900 font-bold">
                            Formula: {item.formula}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemove(itemId)}
                          className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-100 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <div>
                          <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
                            Format (M-A-N)
                          </label>
                          <input
                            type="text"
                            placeholder="1-0-1"
                            value={item.frequencyFormat}
                            onChange={(e) =>
                              handleCartChange(
                                itemId,
                                "frequencyFormat",
                                e.target.value,
                              )
                            }
                            className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-xs font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
                            Days
                          </label>
                          <input
                            type="text"
                            placeholder="15"
                            value={item.durationDays}
                            onChange={(e) =>
                              handleCartChange(
                                itemId,
                                "durationDays",
                                e.target.value,
                              )
                            }
                            className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-xs font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
                            Timing
                          </label>
                          <select
                            value={item.timing}
                            onChange={(e) =>
                              handleCartChange(itemId, "timing", e.target.value)
                            }
                            className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-[11px] font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
                          >
                            <option value="After Meal">After Meal</option>
                            <option value="Before Meal">Before Meal</option>
                            <option value="Empty Stomach">Empty Stomach</option>
                            <option value="Bedtime">Bedtime</option>
                            <option value="As Needed">As Needed</option>
                          </select>
                        </div>
                      </div>

                      {/* Individual Medicine Note Text Area */}
                      <div className="mt-2.5">
                        <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
                          Medicine Note / Instruction
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Take with warm water..."
                          value={item.medicineNote || ""}
                          onChange={(e) =>
                            handleCartChange(
                              itemId,
                              "medicineNote",
                              e.target.value,
                            )
                          }
                          className="w-full px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-xs text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
                        />
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          {/* Cart Footer Actions */}
          <div className="border-t border-purple-200 pt-4 mt-4 flex items-center justify-between gap-3">
            <button
              onClick={() => setSelectedMedicines([])}
              disabled={selectedMedicines.length === 0}
              className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
            >
              Clear Cart
            </button>
            <button
              onClick={handleOpenPDFPreview}
              disabled={selectedMedicines.length === 0}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-xs shadow-lg shadow-purple-900/40 hover:from-purple-700 hover:to-fuchsia-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <Sparkles size={14} /> Generate & Review
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3. TOAST NOTIFICATION COMPONENT */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-2xl border backdrop-blur-xl ${
              toast.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-200"
                : "bg-rose-950/90 border-rose-500/90 text-rose-200"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle size={18} className="text-rose-400 shrink-0" />
            )}
            <p className="text-xs font-bold tracking-wide">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PatientMedicine;














// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FileText,
//   Send,
//   Trash2,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   Stethoscope,
//   CheckCircle2,
//   AlertCircle,
//   Pill,
//   Sparkles,
// } from "lucide-react";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// // ==========================================
// // CONSTANTS & API CONFIGURATION
// // ==========================================
// const API_BASE = "https://medinova-backenddd-j54a.onrender.com/api";
// const APPOINTMENT_API = "https://medinova-backenddd-j54a.onrender.com/api/appointments";
// const SPRING_TRANSITION = { type: "spring", stiffness: 320, damping: 10 };

// const PatientMedicine = () => {
//   const params = useParams();
//   const doctorId = params.id;

//   // ==========================================
//   // STATES
//   // ==========================================
//   const [medicines, setMedicines] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);
//   const limit = 50;

//   // Prescription Cart & Patient Info
//   const [selectedMedicines, setSelectedMedicines] = useState([]);
//   const [globalFrequency, setGlobalFrequency] = useState("");
//   const [patientEmail, setPatientEmail] = useState("");
//   const [patientName, setPatientName] = useState("");
//   const [patientPhone, setPatientPhone] = useState("");

//   // Doctor Details
//   const [doctorInfo, setDoctorInfo] = useState({
//     name: "Dr. Medinova, M.D.",
//     specialization: "Senior Consultant & Full Stack Health Informatics",
//     address: "123 Health Avenue, Medical District, Prayagraj",
//     timings: "Mon - Sat: 09:00 AM - 05:00 PM",
//   });

//   // Toast State
//   const [toast, setToast] = useState({
//     show: false,
//     type: "success",
//     message: "",
//   });

//   const showToast = (type, message) => {
//     setToast({ show: true, type, message });
//     setTimeout(
//       () => setToast({ show: false, type: "success", message: "" }),
//       3000,
//     );
//   };

//   // ==========================================
//   // DATA FETCHING & EFFECTS
//   // ==========================================
//   const fetchMedicines = async (page = 1) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `${API_BASE}/medicines/all?page=${page}&limit=${limit}`,
//       );
//       const result = await response.json();

//       if (result.success) {
//         setMedicines(result.data || []);
//         if (result.pagination) {
//           setTotalPages(result.pagination.totalPages || 1);
//           setTotalItems(result.pagination.totalItems || 0);
//           setCurrentPage(result.pagination.currentPage || page);
//         }
//       }
//     } catch (error) {
//       console.error("Failed to fetch medicines:", error);
//       showToast("error", "Failed to load inventory from server");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchMedicines(currentPage);
//   }, [currentPage]);

//   useEffect(() => {
//     const fetchDoctorProfile = async () => {
//       try {
//         const token =
//           localStorage.getItem("token") || localStorage.getItem("doctorToken");
//         const activeDoctorId = doctorId || localStorage.getItem("doctorId");

//         const endpoints = activeDoctorId
//           ? [
//               `${API_BASE}/doctor/${activeDoctorId}`,
//               `${API_BASE}/doctors/${activeDoctorId}`,
//             ]
//           : [`${API_BASE}/doctor/profile`, `${API_BASE}/doctors/profile`];

//         let docObj = null;

//         for (const endpoint of endpoints) {
//           try {
//             const res = await fetch(endpoint, {
//               headers: {
//                 ...(token ? { Authorization: `Bearer ${token}` } : {}),
//                 "Content-Type": "application/json",
//               },
//             });

//             if (res.ok) {
//               const data = await res.json();
//               docObj =
//                 data.doctor || data.profile || data.data || data.user || data;
//               if (
//                 docObj &&
//                 (docObj.name || docObj.doctorName || docObj.fullName)
//               ) {
//                 break;
//               }
//             }
//           } catch (innerErr) {
//             console.log(`Endpoint failed, trying next...`);
//           }
//         }

//         if (docObj) {
//           setDoctorInfo({
//             name:
//               docObj.name ||
//               docObj.doctorName ||
//               docObj.fullName ||
//               "Dr. Assigned Doctor",
//             specialization:
//               docObj.specialization ||
//               docObj.department ||
//               docObj.speciality ||
//               "General Practitioner",
//             address:
//               docObj.address ||
//               docObj.hospitalAddress ||
//               "123 Health Avenue, Medical District, Prayagraj",
//             timings:
//               docObj.timings ||
//               docObj.workingHours ||
//               "Mon - Sat: 09:00 AM - 05:00 PM",
//           });
//         }
//       } catch (err) {
//         console.error("Failed to fetch doctor profile:", err);
//       }
//     };

//     fetchDoctorProfile();

//     const fetchActiveCompletedPatient = async () => {
//       try {
//         const storedEmail = localStorage.getItem("currentPatientEmail");
//         const storedName = localStorage.getItem("currentPatientName");
//         const storedPhone = localStorage.getItem("currentPatientPhone");

//         if (storedEmail) setPatientEmail(storedEmail);
//         if (storedName) setPatientName(storedName);
//         if (storedPhone) setPatientPhone(storedPhone);

//         const res = await fetch(`${APPOINTMENT_API}/status/completed`);
//         const data = await res.json();
//         if (data.success && data.patient) {
//           setPatientName(data.patient.name || storedName || "");
//           setPatientEmail(data.patient.email || storedEmail || "");
//           setPatientPhone(data.patient.phone || storedPhone || "");
//         }
//       } catch (err) {
//         console.log("Using cached session patient data.");
//       }
//     };

//     fetchActiveCompletedPatient();
//   }, [doctorId]);

//   // ==========================================
//   // CART & PRESCRIPTION HANDLERS
//   // ==========================================
//   const handleSelectMedicine = (med) => {
//     const medId = med._id || med.id;
//     const exists = selectedMedicines.find(
//       (item) => (item._id || item.id) === medId,
//     );

//     const resolvedName =
//       med.medicineName || med.name || med.title || "Unknown Medicine";
//     const resolvedDosage = med.dosage || "625mg";
//     const resolvedFormula = med.formula || "N/A";
//     const resolvedExpiry = med.expiryDate
//       ? med.expiryDate.split("T")[0]
//       : "N/A";

//     if (!exists) {
//       setSelectedMedicines([
//         ...selectedMedicines,
//         {
//           ...med,
//           id: medId,
//           displayName: resolvedName,
//           formula: resolvedFormula,
//           customDosage: resolvedDosage,
//           frequencyFormat: "1-0-1",
//           durationDays: "15",
//           timing: "After Meal",
//           medicineNote: "",
//           expiryDate: resolvedExpiry,
//         },
//       ]);
//       showToast("success", `Added ${resolvedName} to prescription`);
//     } else {
//       showToast("error", "Medicine already in prescription cart");
//     }
//   };

//   const handleRemove = (id) => {
//     setSelectedMedicines(
//       selectedMedicines.filter((item) => (item._id || item.id) !== id),
//     );
//   };

//   const handleCartChange = (id, field, value) => {
//     setSelectedMedicines(
//       selectedMedicines.map((item) =>
//         (item._id || item.id) === id ? { ...item, [field]: value } : item,
//       ),
//     );
//   };

//   // Filter logic
//   const filteredMedicines = medicines.filter((med) => {
//     const searchTerm = search.toLowerCase();
//     const expiryYear = med.expiryDate
//       ? new Date(med.expiryDate).getFullYear().toString()
//       : "";
//     const nameField = med.medicineName || med.name || "";

//     return (
//       nameField.toLowerCase().includes(searchTerm) ||
//       med.formula?.toLowerCase().includes(searchTerm) ||
//       med.batchNumber?.toLowerCase().includes(searchTerm) ||
//       med.dosage?.toLowerCase().includes(searchTerm) ||
//       med.stockQuantity?.toString().includes(searchTerm) ||
//       med.strips?.toString().includes(searchTerm) ||
//       med.price?.toString().includes(searchTerm) ||
//       expiryYear.includes(searchTerm)
//     );
//   });

//   // ==========================================
//   // ULTRA-PREMIUM 3D LAYERED PDF GENERATION
//   // ==========================================
//   const buildPDF = (cartItems) => {
//     const doc = new jsPDF({ unit: "mm", format: "a4" });
//     const pageWidth = doc.internal.pageSize.getWidth();
//     const pageHeight = doc.internal.pageSize.getHeight();
//     const margin = 12;

//     // 1. ULTRA-LUXURY 3D/METALLIC GRADIENT HEADER BANNER
//     const headerHeight = 30;
//     const gradSteps = 35;
//     const stepHeight = headerHeight / gradSteps;
//     for (let i = 0; i < gradSteps; i++) {
//       const ratio = i / gradSteps;
//       const r = Math.round(30 + ratio * (150 - 30));
//       const g = Math.round(27 + ratio * (40 - 27));
//       const b = Math.round(185 + ratio * (220 - 185));
//       doc.setFillColor(r, g, b);
//       doc.rect(0, i * stepHeight, pageWidth, stepHeight + 0.2, "F");
//     }

//     doc.setFillColor(255, 255, 255, 0.12);
//     doc.rect(0, 0, pageWidth, 4, "F");

//     doc.setFillColor(216, 180, 254);
//     doc.rect(0, headerHeight, pageWidth, 1.5, "F");

//     try {
//       doc.addImage("/logo1.png", "PNG", margin, 5, 19, 19);
//     } catch (e) {
//       doc.setFillColor(255, 255, 255, 0.25);
//       doc.roundedRect(margin, 5, 19, 19, 3, 3, "F");
//       doc.setFont("helvetica", "bold");
//       doc.setFontSize(13);
//       doc.setTextColor(255, 255, 255);
//       doc.text("M", margin + 6, 17.5);
//     }

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(15);
//     doc.setTextColor(255, 255, 255);
//     doc.text("MEDINOVA", 35, 14);

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(6);
//     doc.setTextColor(233, 213, 255);
//     doc.text("NEXT-GEN CLINICAL HEALTHCARE & PHARMACY SUITE", 35, 19);

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(6.5);
//     doc.setTextColor(255, 255, 255);
//     doc.text(doctorInfo.address, pageWidth - margin, 9.5, { align: "right" });

//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(6);
//     doc.setTextColor(226, 232, 240);
//     doc.text(doctorInfo.timings, pageWidth - margin, 14, { align: "right" });

//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(216, 180, 254);
//     doc.text(
//       `Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}`,
//       pageWidth - margin,
//       19,
//       { align: "right" },
//     );

//     // 2. DOCTOR NAME & SPECIALIZATION
//     const doctorFullName = `Dr. ${doctorInfo.name.replace(/^Dr\.\s*/i, "")}`;

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(12.5);
//     doc.setTextColor(67, 56, 202);
//     doc.text(doctorFullName, margin, 37);

//     doc.setFont("helvetica", "italic");
//     doc.setFontSize(8);
//     doc.setTextColor(100, 116, 139);
//     doc.text(doctorInfo.specialization, margin, 42);

//     // 3. ELEGANT CLEAN PATIENT RECORD CARD WITH RESTORED DAYS
//     doc.setFillColor(245, 243, 255);
//     doc.setDrawColor(203, 213, 225);
//     doc.setLineWidth(0.3);
//     doc.roundedRect(margin, 45, pageWidth - margin * 2, 23, 2.5, 2.5, "FD");

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(7.5);
//     doc.setTextColor(109, 40, 217);
//     doc.text("PATIENT INFORMATION RECORD", margin + 5, 51);

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(7.5);
//     doc.setTextColor(71, 85, 105);
//     doc.text("Patient Name:", margin + 5, 58);
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(15, 23, 42);
//     doc.text(patientName || "Walk-in Patient", margin + 26, 58);

//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(71, 85, 105);
//     doc.text("Phone:", margin + 70, 58);
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(15, 23, 42);
//     doc.text(patientPhone || "N/A", margin + 80, 58);

//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(71, 85, 105);
//     doc.text("Email:", margin + 115, 58);
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(15, 23, 42);
//     doc.text(patientEmail || "N/A", margin + 125, 58);

//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(71, 85, 105);
//     doc.text("Days:", margin + 165, 58);
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(15, 23, 42);
//     const representativeDays =
//       cartItems.length > 0 ? cartItems[0].durationDays || "15" : "15";
//     doc.text(`${representativeDays} Days`, margin + 175, 58);

//     // Global Clinical Notes Row (Main note in patient record -> Bold & Green)
//     if (globalFrequency) {
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(109, 40, 217);
//       doc.text("Clinical Notes:", margin + 5, 65);
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(22, 163, 74); // Bold and green color
//       doc.text(globalFrequency, margin + 26, 65);
//     }

//     // 4. STYLIZED PRESCRIPTION TABLE WITH SMALLER Rx SYMBOL ALIGNED ON THE SAME LINE
//     const tableStartY = 73;

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(11);
//     doc.setTextColor(109, 40, 217);
//     doc.text("Rx", margin, tableStartY - 3.5);

//     const tableRows = (cartItems || []).map((med, index) => {
//       const rawName =
//         med.displayName || med.medicineName || med.name || "Unknown Medicine";
//       const rawDosage = med.customDosage || med.dosage || "";
//       // Formats medicine name with dosage attached (e.g., Dolo-625mg)
//       const medNameWithDosage = rawDosage
//         ? `${rawName}  -  ${rawDosage}`
//         : rawName;

//       // Timing formatting: 1 margin space (blank line) above the medicine note
//       const timingText = med.medicineNote
//         ? `${med.timing || "After Meal"}\n\nNote: ${med.medicineNote}`
//         : `${med.timing || "After Meal"}`;

//       return [
//         index + 1,
//         medNameWithDosage,
//         med.formula || "N/A",
//         med.frequencyFormat || "1-0-1",
//         timingText,
//         `${med.durationDays || "15"} Days`,
//       ];
//     });

//     autoTable(doc, {
//       startY: tableStartY,
//       head: [
//         [
//           "#",
//           "MEDICINE NAME",
//           "FORMULA / SALT",
//           "DOSAGE (M-A-N)",
//           "TIMING",
//           "DURATION",
//         ],
//       ],
//       body: tableRows,
//       theme: "grid",
//       headStyles: {
//         fillColor: [109, 40, 217],
//         textColor: [255, 255, 255],
//         fontStyle: "bold",
//         fontSize: 7.5,
//         halign: "center",
//         cellPadding: 4.5,
//       },
//       bodyStyles: {
//         fontSize: 8,
//         textColor: [15, 23, 42],
//         cellPadding: 4,
//       },
//       alternateRowStyles: {
//         fillColor: [250, 245, 255],
//       },
//       styles: {
//         valign: "middle",
//         fillColor: [255, 255, 255],
//         lineColor: [221, 214, 254],
//         lineWidth: 0.25,
//       },
//       columnStyles: {
//         0: {
//           cellWidth: 8,
//           halign: "center",
//           fontStyle: "bold",
//           textColor: [109, 40, 217],
//         },
//         1: { cellWidth: 50, fontStyle: "bold", textColor: [67, 56, 202] },
//         2: { cellWidth: 40, fontStyle: "bold", textColor: [30, 41, 59] },
//         3: {
//           cellWidth: 30,
//           halign: "center",
//           fontStyle: "bold",
//           textColor: [100, 100, 100], // Fade black / muted dark color for dosage
//         },
//         4: { cellWidth: 30, halign: "center" },
//         5: {
//           cellWidth: 28,
//           halign: "center",
//           fontStyle: "bold",
//           textColor: [71, 85, 105],
//         },
//       },
//       didDrawCell: (data) => {
//         // Custom styling for individual medicine note inside the timing column
//         if (data.section === "body" && data.column.index === 4) {
//           const cellText = data.cell.text.join("\n");
//           if (cellText.includes("Note:")) {
//             const parts = cellText.split("\n\nNote:");
//             if (parts.length > 1) {
//               const { x, y, width, height } = data.cell;
//               const padding = data.cell.padding("top");

//               // Clear cell area to redraw with custom colors
//               doc.setFillColor(255, 255, 255);
//               if (data.row.index % 2 === 1) {
//                 doc.setFillColor(250, 245, 255);
//               }
//               doc.rect(x, y, width, height, "F");

//               // Draw timing text normally
//               doc.setFont("helvetica", "normal");
//               doc.setFontSize(8);
//               doc.setTextColor(15, 23, 42);
//               const textX = x + width / 2;
//               const timingY = y + padding + 3;
//               doc.text(parts[0], textX, timingY, { align: "center" });

//               // Draw medicine note in bold and red color
//               doc.setFont("helvetica", "bold");
//               doc.setFontSize(7.5);
//               doc.setTextColor(220, 38, 38); // Red color
//               doc.text(`Note:${parts[1]}`, textX, timingY + 6.5, {
//                 align: "center",
//               });
//             }
//           }
//         }
//       },
//       didDrawPage: (data) => {
//         doc.setFont("helvetica", "bold");
//         doc.setFontSize(11);
//         doc.setTextColor(109, 40, 217);
//         doc.text("Rx", margin, data.settings.startY - 3.5);
//       },
//     });

//     // 5. FOOTER & AUTHORIZED SIGNATURE SECTION
//     const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 14 : 125;
//     const signatureY = finalY > pageHeight - 28 ? pageHeight - 20 : finalY;

//     doc.setFillColor(248, 245, 255);
//     doc.rect(0, pageHeight - 9, pageWidth, 9, "F");

//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(6);
//     doc.setTextColor(148, 163, 184);
//     doc.text(
//       "Medinova Healthcare Suite — Digitally Authenticated E-Prescription. Please consult physician before modifying dosage.",
//       margin,
//       pageHeight - 3.5,
//     );

//     doc.setFont("helvetica", "italic");
//     doc.setFontSize(6.5);
//     doc.setTextColor(100, 116, 139);
//     doc.text(
//       "Verified Medical Practitioner",
//       pageWidth - margin,
//       signatureY - 8,
//       { align: "right" },
//     );

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(8.5);
//     doc.setTextColor(51, 65, 85);
//     doc.text(doctorFullName, pageWidth - margin, signatureY, {
//       align: "right",
//     });

//     doc.setDrawColor(147, 51, 234);
//     doc.setLineWidth(0.4);
//     doc.line(
//       pageWidth - 50,
//       signatureY - 3,
//       pageWidth - margin,
//       signatureY - 3,
//     );

//     return doc;
//   };

//   const handleOpenPDFPreview = () => {
//     if (selectedMedicines.length === 0) {
//       showToast("error", "Prescription cart is empty. Add medicines first.");
//       return;
//     }
//     try {
//       const doc = buildPDF(selectedMedicines);
//       const pdfBlob = doc.output("blob");
//       const pdfUrl = URL.createObjectURL(pdfBlob);
//       window.open(pdfUrl, "_blank");
//       showToast("success", "Prescription generated and opened for review!");
//     } catch (err) {
//       console.error("PDF Preview Error:", err);
//       showToast("error", "Failed to generate prescription preview.");
//     }
//   };

//   const handleSendEmail = async () => {
//     if (!patientEmail) {
//       showToast("error", "Please provide a patient email address.");
//       return;
//     }
//     if (selectedMedicines.length === 0) {
//       showToast("error", "Prescription cart is empty.");
//       return;
//     }

//     try {
//       const doc = buildPDF(selectedMedicines);
//       const pdfBase64 = doc.output("datauristring");

//       const response = await fetch(`${API_BASE}/prescriptions/send`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email: patientEmail,
//           name: patientName,
//           phone: patientPhone,
//           medicines: selectedMedicines,
//           frequency: globalFrequency,
//           pdfData: pdfBase64,
//         }),
//       });

//       const result = await response.json();
//       if (result.success) {
//         showToast("success", "Prescription sent to patient email & portal!");
//       } else {
//         showToast(
//           "error",
//           result.message || "Failed to transmit prescription.",
//         );
//       }
//     } catch (error) {
//       console.error("Email send error:", error);
//       showToast("error", "Server communication error.");
//     }
//   };

//   // ==========================================
//   // RENDER COMPONENT
//   // ==========================================
//   return (
//     <div className="min-h-screen bg-black/3 p-4 md:p-8 font-sans">
//       {/* 1. COMPACT VIBRANT HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-gradient-to-r from-purple-900 via-fuchsia-700 to-indigo-600 p-3 px-6 rounded-2xl shadow-xl border border-purple-500/30 mb-6 flex flex-wrap gap-4 items-center justify-between text-white relative overflow-hidden"
//       >
//         <div className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-800/90 rounded-full blur-2xl pointer-events-none"></div>

//         <div className="flex items-center gap-3 relative z-10">
//           <div className="p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner w-8 h-8 flex items-center justify-center shrink-0">
//             <img
//               src="/logo1.png"
//               alt="Logo"
//               className="w-full h-full object-contain"
//               onError={(e) => {
//                 e.target.style.display = "none";
//               }}
//             />
//             <Stethoscope
//               size={16}
//               className="absolute text-fuchsia-300"
//               style={{ display: "none" }}
//             />
//           </div>
//           <div>
//             <h1 className="text-base font-extrabold tracking-wide bg-gradient-to-r from-white via-fuchsia-200 to-purple-300 bg-clip-text text-transparent flex items-center gap-2">
//               MEDINOVA{" "}
//               <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-fuchsia-500/30 border border-fuchsia-400/40 text-fuchsia-200">
//                 Portal
//               </span>
//             </h1>
//             <p className="text-[15px] text-fuchsia-400 font-medium">
//               {doctorInfo.name} <span className="text-zinc-900 mx-1">•</span>{" "}
//               <span className="italic text-purple-200">
//                 {doctorInfo.specialization}
//               </span>
//             </p>
//           </div>
//         </div>

//         {/* Patient Form Input Controls */}
//         <div className="flex flex-wrap items-center gap-2.5 relative z-10">
//           <div className="flex flex-col">
//             <motion.input
//               whileHover={{ scale: 1.03 }}
//               transition={SPRING_TRANSITION}
//               type="text"
//               placeholder="Patient Name"
//               value={patientName}
//               onChange={(e) => setPatientName(e.target.value)}
//               className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-32 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
//             />
//           </div>

//           <div className="flex flex-col">
//             <motion.input
//               whileHover={{ scale: 1.03 }}
//               transition={SPRING_TRANSITION}
//               type="text"
//               placeholder="Phone Number"
//               value={patientPhone}
//               onChange={(e) => setPatientPhone(e.target.value)}
//               className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-32 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
//             />
//           </div>

//           <div className="flex flex-col">
//             <motion.input
//               whileHover={{ scale: 1.03 }}
//               transition={SPRING_TRANSITION}
//               type="email"
//               placeholder="Patient Email"
//               value={patientEmail}
//               onChange={(e) => setPatientEmail(e.target.value)}
//               className="py-1.5 px-3 text-xs rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-purple-200/60 outline-none w-36 hover:bg-fuchsia-200 hover:text-purple-950 hover:placeholder-purple-900/60 focus:bg-white/20 transition-all shadow-inner"
//             />
//           </div>

//           <div className="flex items-center gap-2 ml-1">
//             <motion.button
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={handleOpenPDFPreview}
//               className="flex items-center gap-1.5 bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-600 hover:to-purple-700 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-lg shadow-purple-900/40 border border-fuchsia-400/30 transition-all cursor-pointer"
//             >
//               <FileText size={13} /> Review PDF
//             </motion.button>

//             <motion.button
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={handleSendEmail}
//               className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-lg shadow-emerald-900/40 border border-emerald-400/30 transition-all cursor-pointer"
//             >
//               <Send size={13} /> Send
//             </motion.button>
//           </div>
//         </div>
//       </motion.div>

//       {/* 2. MAIN BODY SECTION */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Left Side: Medicine Inventory Catalog */}
//         <motion.div
//           whileHover={{
//             scale: 1.03,
//             boxShadow: "0 0 25px rgba(168, 85, 247, 1)",
//           }}
//           transition={SPRING_TRANSITION}
//           className="lg:col-span-2 bg-black/20 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-purple-950 border border-purple-500 flex flex-col justify-between relative overflow-hidden"
//         >
//           <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-200/40 to-transparent rounded-bl-full pointer-events-none"></div>

//           <div>
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-sm font-bold tracking-wider text-purple-950 uppercase flex items-center gap-2">
//                 <Pill size={16} className="text-fuchsia-600" /> Medicine
//                 Inventory Catalog
//               </h2>
//               <span className="text-[11px] font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60">
//                 Click row to add
//               </span>
//             </div>

//             <div className="relative mb-5">
//               <Search
//                 className="absolute left-4 top-3.5 text-purple-400"
//                 size={17}
//               />
//               <motion.input
//                 whileHover={{ scale: 1.02 }}
//                 type="text"
//                 placeholder="Search inventory by medicine name, formula, dosage, stock or price..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="w-full pl-12 pr-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-200/80 outline-none text-zinc-800 text-xs font-medium hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
//               />
//             </div>

//             <div className="overflow-x-auto min-h-[400px] rounded-2xl border border-black/30 shadow-inner">
//               <table className="w-full text-left border-collapse">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-purple-900 to-fuchsia-900 text-white text-[11px] font-bold uppercase tracking-wider">
//                     <th className="p-3.5 pl-4">Medicine Name</th>
//                     <th className="p-3.5">Formula</th>
//                     <th className="p-3.5">Dosage</th>
//                     <th className="p-3.5">Expiry</th>
//                     <th className="p-3.5 pr-4">Stock</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     <tr>
//                       <td
//                         colSpan="5"
//                         className="text-center p-12 text-purple-400 font-medium animate-pulse"
//                       >
//                         Loading database inventory...
//                       </td>
//                     </tr>
//                   ) : filteredMedicines.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan="5"
//                         className="text-center p-12 text-purple-400 font-medium"
//                       >
//                         No matching medicines found in catalog.
//                       </td>
//                     </tr>
//                   ) : (
//                     filteredMedicines.map((med, index) => {
//                       const rowBgClass =
//                         index % 2 === 0
//                           ? "bg-fuchsia-100/90 hover:bg-fuchsia-300"
//                           : "bg-fuchsia-300/80 hover:bg-fuchsia-400";

//                       return (
//                         <tr
//                           key={med._id || med.id}
//                           onClick={() => handleSelectMedicine(med)}
//                           className={`border-b border-fuchsia-200/60 cursor-pointer transition-all text-xs group ${rowBgClass}`}
//                         >
//                           <td className="p-3.5 pl-4 font-bold text-purple-950 group-hover:text-purple-900">
//                             {med.medicineName || med.name}
//                           </td>
//                           <td className="p-3.5 text-purple-950 font-bold">
//                             {med.formula || "N/A"}
//                           </td>
//                           <td className="p-3.5 text-purple-950 font-semibold">
//                             {med.dosage}
//                           </td>
//                           <td className="p-3.5 text-purple-900/80 font-medium">
//                             {med.expiryDate
//                               ? med.expiryDate.split("T")[0]
//                               : "N/A"}
//                           </td>
//                           <td className="p-3.5 pr-4">
//                             <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 text-[10px]">
//                               {med.stockQuantity} in stock
//                             </span>
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Pagination Controls */}
//           {!loading && totalPages > 0 && (
//             <div className="flex items-center justify-between border-t border-purple-300 pt-4 mt-5">
//               <span className="text-sm text-purple-900 font-bold">
//                 Total Catalog Items:{" "}
//                 <strong className="text-purple-950">{totalItems}</strong>
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   disabled={currentPage === 1}
//                   onClick={() =>
//                     setCurrentPage((prev) => Math.max(prev - 1, 1))
//                   }
//                   className="p-2 rounded-xl hover:scale-[1.02] transition-transform duration-300 border border-purple-800 bg-purple-100 text-purple-900 hover:bg-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
//                 >
//                   <ChevronLeft size={16} />
//                 </button>
//                 <span className="text-xs font-bold text-purple-950 px-3 py-1 bg-purple-50 rounded-xl border border-purple-900">
//                   Page {currentPage} of {totalPages}
//                 </span>
//                 <button
//                   disabled={currentPage === totalPages}
//                   onClick={() =>
//                     setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//                   }
//                   className="p-2 hover:scale-[1.02] transition-transform duration-300 rounded-xl border border-purple-800 bg-purple-50/50 text-purple-900 hover:bg-purple-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
//                 >
//                   <ChevronRight size={16} />
//                 </button>
//               </div>
//             </div>
//           )}
//         </motion.div>

//         {/* Right Side: Prescription Cart & Global Clinical Notes */}
//         <motion.div
//           whileHover={{
//             scale: 1.03,
//             boxShadow: "0 0 25px rgba(168, 85, 247, 1)",
//           }}
//           transition={SPRING_TRANSITION}
//           className="bg-black/20 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-purple-950 border border-purple-500 flex flex-col justify-between"
//         >
//           <div>
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-sm font-bold tracking-wider text-purple-950 uppercase flex items-center gap-2">
//                 <FileText size={16} className="text-fuchsia-600" /> Prescription
//                 Cart
//               </h2>
//               <span className="text-xs font-extrabold text-fuchsia-600 bg-fuchsia-100 px-2.5 py-0.5 rounded-full border border-fuchsia-300">
//                 {selectedMedicines.length} items
//               </span>
//             </div>

//             {/* Global Frequency / Clinical Note Input */}
//             <div className="mb-4">
//               <label className="block text-[11px] font-bold text-purple-950 uppercase tracking-wide mb-1">
//                 Global Clinical Notes / Frequency
//               </label>
//               <input
//                 type="text"
//                 placeholder="e.g. Take for 5 days with warm water..."
//                 value={globalFrequency}
//                 onChange={(e) => setGlobalFrequency(e.target.value)}
//                 className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 outline-none text-xs text-purple-950 placeholder-purple-400 font-medium hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
//               />
//             </div>

//             {/* Selected Items List */}
//             <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
//               {selectedMedicines.length === 0 ? (
//                 <div className="text-center py-16 text-purple-400 border-2 border-dashed border-purple-200/60 rounded-2xl bg-purple-50/30">
//                   <Pill size={32} className="mx-auto mb-2 opacity-40" />
//                   <p className="text-xs font-bold text-purple-900">
//                     Cart is empty
//                   </p>
//                   <p className="text-[11px] text-purple-600">
//                     Click items from inventory to add
//                   </p>
//                 </div>
//               ) : (
//                 selectedMedicines.map((item) => {
//                   const itemId = item._id || item.id;
//                   return (
//                     <motion.div
//                       key={itemId}
//                       initial={{ opacity: 0, scale: 0.95 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       exit={{ opacity: 0, scale: 0.95 }}
//                       className="p-3.5 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-purple-50 border border-purple-200 shadow-md relative group hover:border-purple-400 transition-all"
//                     >
//                       <div className="flex items-start justify-between gap-2 mb-2">
//                         <div>
//                           <h4 className="text-xs font-extrabold text-purple-950">
//                             {item.displayName}
//                           </h4>
//                           <p className="text-[10px] text-purple-900 font-bold">
//                             Formula: {item.formula}
//                           </p>
//                         </div>
//                         <button
//                           onClick={() => handleRemove(itemId)}
//                           className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-100 transition-colors cursor-pointer"
//                         >
//                           <Trash2 size={14} />
//                         </button>
//                       </div>

//                       <div className="grid grid-cols-3 gap-2 mt-2">
//                         <div>
//                           <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
//                             Format (M-A-N)
//                           </label>
//                           <input
//                             type="text"
//                             placeholder="1-0-1"
//                             value={item.frequencyFormat}
//                             onChange={(e) =>
//                               handleCartChange(
//                                 itemId,
//                                 "frequencyFormat",
//                                 e.target.value,
//                               )
//                             }
//                             className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-xs font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner text-center"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
//                             Days
//                           </label>
//                           <input
//                             type="text"
//                             placeholder="15"
//                             value={item.durationDays}
//                             onChange={(e) =>
//                               handleCartChange(
//                                 itemId,
//                                 "durationDays",
//                                 e.target.value,
//                               )
//                             }
//                             className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-xs font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner text-center"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
//                             Timing
//                           </label>
//                           <select
//                             value={item.timing}
//                             onChange={(e) =>
//                               handleCartChange(itemId, "timing", e.target.value)
//                             }
//                             className="w-full px-2 py-1 rounded-lg bg-white border border-purple-200 text-[11px] font-semibold text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
//                           >
//                             <option value="After Meal">After Meal</option>
//                             <option value="Before Meal">Before Meal</option>
//                             <option value="Empty Stomach">Empty Stomach</option>
//                             <option value="Bedtime">Bedtime</option>
//                             <option value="As Needed">As Needed</option>
//                           </select>
//                         </div>
//                       </div>

//                       {/* Individual Medicine Note Text Area */}
//                       <div className="mt-2.5">
//                         <label className="block text-[9px] font-bold text-purple-800 uppercase mb-0.5">
//                           Medicine Note / Instruction
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="e.g. Take with warm water..."
//                           value={item.medicineNote || ""}
//                           onChange={(e) =>
//                             handleCartChange(
//                               itemId,
//                               "medicineNote",
//                               e.target.value,
//                             )
//                           }
//                           className="w-full px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-xs text-purple-950 outline-none hover:bg-fuchsia-200 hover:text-purple-950 transition-all shadow-inner"
//                         />
//                       </div>
//                     </motion.div>
//                   );
//                 })
//               )}
//             </div>
//           </div>

//           {/* Cart Footer Actions */}
//           <div className="border-t border-purple-200 pt-4 mt-4 flex items-center justify-between gap-3">
//             <button
//               onClick={() => setSelectedMedicines([])}
//               disabled={selectedMedicines.length === 0}
//               className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
//             >
//               Clear Cart
//             </button>
//             <button
//               onClick={handleOpenPDFPreview}
//               disabled={selectedMedicines.length === 0}
//               className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-xs shadow-lg shadow-purple-900/40 hover:from-purple-700 hover:to-fuchsia-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
//             >
//               <Sparkles size={14} /> Generate & Review
//             </button>
//           </div>
//         </motion.div>
//       </div>

//       {/* 3. TOAST NOTIFICATION COMPONENT */}
//       <AnimatePresence>
//         {toast.show && (
//           <motion.div
//             initial={{ opacity: 0, y: 50, scale: 0.9 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 20, scale: 0.9 }}
//             className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-2xl border backdrop-blur-xl ${
//               toast.type === "success"
//                 ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-200"
//                 : "bg-rose-950/90 border-rose-500/90 text-rose-200"
//             }`}
//           >
//             {toast.type === "success" ? (
//               <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
//             ) : (
//               <AlertCircle size={18} className="text-rose-400 shrink-0" />
//             )}
//             <p className="text-xs font-bold tracking-wide">{toast.message}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default PatientMedicine;
