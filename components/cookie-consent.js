"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { repairMojibakeDeep } from "@/lib/mojibake";

const consentKey = "astro-va:analytics-consent";

const copyByLang = {
  en: {
    title: "Privacy-friendly analytics",
    description:
      "Astro-va can use optional analytics to understand page quality and keep the site useful. No analytics script loads unless you allow it.",
    accept: "Allow analytics",
    reject: "Only necessary",
    privacy: "Privacy",
    cookies: "Cookies",
  },
  tr: {
    title: "Gizlilik odaklı analiz",
    description:
      "Astro-va, sayfa kalitesini anlamak ve siteyi geliştirmek için isteğe bağlı analiz kullanabilir. İzin vermedikçe analiz betiği yüklenmez.",
    accept: "Analize izin ver",
    reject: "Sadece gerekli",
    privacy: "Gizlilik",
    cookies: "Çerezler",
  },
};

const repairedCopyByLang = repairMojibakeDeep(copyByLang);

function getCurrentLanguage() {
  if (typeof window === "undefined") {
    return "en";
  }

  return window.location.pathname.startsWith("/tr") ? "tr" : "en";
}

export function CookieConsent({ enabled }) {
  const [visible, setVisible] = useState(false);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      setLang(getCurrentLanguage());
      setVisible(!window.localStorage.getItem(consentKey));
    });

    return () => window.cancelAnimationFrame(frame);
  }, [enabled]);

  if (!enabled || !visible) {
    return null;
  }

  const copy = repairedCopyByLang[lang] || repairedCopyByLang.en;

  function choose(value) {
    window.localStorage.setItem(consentKey, value);
    window.dispatchEvent(new Event("astro-va:analytics-consent"));
    setVisible(false);
  }

  return (
    <aside
      className="cookie-consent glass-panel fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-3xl p-4 sm:p-5"
      aria-label={copy.title}
    >
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="display-font text-base font-semibold text-foreground">
            {copy.title}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">{copy.description}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-muted">
            <Link prefetch={false} className="focus-ring inline-flex min-h-11 items-center rounded-lg py-2" href={lang === "tr" ? "/tr/gizlilik" : "/en/privacy"}>
              {copy.privacy}
            </Link>
            <Link prefetch={false} className="focus-ring inline-flex min-h-11 items-center rounded-lg py-2" href={`/${lang}/cookies`}>
              {copy.cookies}
            </Link>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 md:min-w-64">
          <button
            type="button"
            className="button-primary focus-ring px-4 py-3 text-sm"
            onClick={() => choose("granted")}
          >
            {copy.accept}
          </button>
          <button
            type="button"
            className="button-secondary focus-ring px-4 py-3 text-sm"
            onClick={() => choose("denied")}
          >
            {copy.reject}
          </button>
        </div>
      </div>
    </aside>
  );
}
