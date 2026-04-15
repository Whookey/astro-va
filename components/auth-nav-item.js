"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { readStoredProfile } from "@/lib/auth-client";

const copyByLang = {
  tr: {
    login: "Giriş",
    profile: "Hesabım",
  },
  en: {
    login: "Sign in",
    profile: "My profile",
  },
};

export function AuthNavItem({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    function syncProfile() {
      setHasProfile(Boolean(readStoredProfile()));
    }

    syncProfile();
    window.addEventListener("storage", syncProfile);
    window.addEventListener("astro-va:auth", syncProfile);

    return () => {
      window.removeEventListener("storage", syncProfile);
      window.removeEventListener("astro-va:auth", syncProfile);
    };
  }, []);

  return (
    <Link
      prefetch={false}
      href={hasProfile ? `/${lang}/profile` : `/${lang}/login`}
      className="focus-ring min-h-11 shrink-0 rounded-lg border border-line bg-surface-strong px-3 py-2 text-center text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-surface sm:px-4"
    >
      {hasProfile ? copy.profile : copy.login}
    </Link>
  );
}
