import axios from "axios";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

export default function VerifyPaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    const verifyPayment = async () => {
      const params = new URLSearchParams(location.search || "");
      const sessionId = params.get("session_id") || params.get("session_Id");

      if (location.pathname === "/appointment/cancel") {
        if (!cancelled)
          navigate("/appointments?payment_status=Cancelled", { replace: true });
        return;
      }

      if (!sessionId) {
        console.log("⚠️ [DEBUG] No session_id found in URL");
        if (!cancelled)
          navigate("/appointments?payment_status=Failed", { replace: true });
        return;
      }

      try {
        console.log("⚡ [DEBUG] Verifying payment with session_id:", sessionId);

        const res = await axios.get(`${API_BASE}/api/appointments/confirm`, {
          params: { session_id: sessionId }, 
          timeout: 15000,
        });

        if (cancelled) return;

        if (res?.data?.success) {
          console.log("✅ [DEBUG] Payment verified successfully");
          navigate("/appointments?payment_status=Paid", { replace: true });
        } else {
          console.log(
            "❌ [DEBUG] Payment verification returned success: false",
          );
          navigate("/appointments?payment_status=Failed", { replace: true });
        }
      } catch (error) {
        console.error(
          "❌ [DEBUG] Payment verification API failed:",
          error.message,
        );
        if (!cancelled)
          navigate("/appointments?payment_status=Failed", { replace: true });
      }
    };

    verifyPayment();
    return () => {
      cancelled = true;
    };
  }, [location, navigate]);

  return null;
}
