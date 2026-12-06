"use client";

import { useEffect } from "react";
import { campaignParams, trackEventWhenReady } from "@/components/Analytics";

/**
 * Sends `business_card_scan` once per browser session when /connect is opened from
 * the business-card QR code (utm_source=business_card & utm_medium=qr).
 * Reloads and back-navigation in the same session don't count twice.
 */
export function ConnectScanTracker() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("utm_source") !== "business_card" || params.get("utm_medium") !== "qr") return;
    try {
      if (sessionStorage.getItem("cjp_card_scan")) return;
      sessionStorage.setItem("cjp_card_scan", "1");
    } catch {}
    trackEventWhenReady("business_card_scan", { page_path: window.location.pathname, ...campaignParams() });
  }, []);
  return null;
}
