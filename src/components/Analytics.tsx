"use client";

import Script from "next/script";
import { useEffect } from "react";
import { business } from "@/config/business";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

/** Send a GA4 event if analytics is configured. Safe to call anywhere on the client. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", name, params);
}

/** Like trackEvent, but waits (up to ~5s) for GA to finish loading — for events fired as a page opens. */
export function trackEventWhenReady(name: string, params: Record<string, unknown> = {}) {
  let tries = 0;
  const attempt = () => {
    if (typeof window.gtag === "function") return trackEvent(name, params);
    if (++tries < 25) setTimeout(attempt, 200);
  };
  attempt();
}

/** The visitor's campaign (UTM) parameters: the current URL first, then the session's first touch. */
export function campaignParams(): Record<string, string> {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = Object.fromEntries(
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].flatMap((k) =>
        params.get(k) ? [[k, params.get(k)!.slice(0, 100)]] : [],
      ),
    );
    if (Object.keys(fromUrl).length) return fromUrl;
    return JSON.parse(sessionStorage.getItem("cjp_utm") ?? "{}");
  } catch {
    return {};
  }
}

/**
 * Google Analytics 4 (business.gaMeasurementId; env NEXT_PUBLIC_GA_MEASUREMENT_ID overrides the default).
 * Tracks every tap on a tel: link as `call_click` (mark it as a key event in GA4)
 * so you can see which pages turn visitors into phone calls. A link with a
 * `data-track="event_name"` attribute sends that event instead (one event per tap).
 */
export function Analytics() {
  const id = business.gaMeasurementId;

  // Remember the campaign that brought the visitor (first touch this session) so leads can report it.
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].flatMap((k) =>
          params.get(k) ? [[k, params.get(k)!.slice(0, 100)]] : [],
        ),
      );
      if (Object.keys(utm).length && !sessionStorage.getItem("cjp_utm")) sessionStorage.setItem("cjp_utm", JSON.stringify(utm));
    } catch {}
  }, []);

  useEffect(() => {
    if (!id) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const tracked = target?.closest?.("a[data-track]");
      if (tracked) {
        trackEvent(tracked.getAttribute("data-track")!, {
          page_path: window.location.pathname,
          link_url: tracked.getAttribute("href"),
          ...campaignParams(),
        });
        return;
      }
      const link = target?.closest?.('a[href^="tel:"]');
      if (link) trackEvent("call_click", { page_path: window.location.pathname, link_text: link.textContent?.trim() });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [id]);

  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(id)});`}
      </Script>
    </>
  );
}
