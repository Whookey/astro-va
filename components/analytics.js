"use client";

import { useEffect } from "react";

const consentKey = "astro-va:analytics-consent";

function loadGoogleAnalytics(measurementId) {
  if (!measurementId || window.gtag) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    cookie_flags: "SameSite=None;Secure",
    send_page_view: true,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    measurementId,
  )}`;
  document.head.appendChild(script);
}

export function Analytics({ measurementId }) {
  useEffect(() => {
    if (!measurementId) {
      return undefined;
    }

    function activateIfAllowed() {
      if (window.localStorage.getItem(consentKey) === "granted") {
        loadGoogleAnalytics(measurementId);
      }
    }

    function trackClick(event) {
      const target = event.target.closest?.("[data-analytics-event]");

      if (!target || !window.gtag) {
        return;
      }

      window.gtag("event", target.dataset.analyticsEvent, {
        event_category: target.dataset.analyticsCategory || "engagement",
        event_label: target.dataset.analyticsLabel || target.textContent?.trim(),
      });
    }

    activateIfAllowed();
    window.addEventListener("astro-va:analytics-consent", activateIfAllowed);
    document.addEventListener("click", trackClick, true);

    return () => {
      window.removeEventListener("astro-va:analytics-consent", activateIfAllowed);
      document.removeEventListener("click", trackClick, true);
    };
  }, [measurementId]);

  return null;
}
