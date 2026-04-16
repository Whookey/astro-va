"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import {
  clearStoredProfile,
  mayHaveSession,
  readStoredProfile,
  writeStoredProfile,
} from "@/lib/auth-client";

const copyByLang = {
  tr: {
    eyebrow: "Sana özel başlangıç",
    guestTitle: "Burcunu her gelişinde hazır görmek ister misin?",
    guestDescription:
      "Ücretsiz hesap oluştur, doğum tarihini kaydet ve ana ekranda kendi burcunla bugünün aşk, iş, para ve enerji notlarını gör.",
    login: "Giriş yap",
    register: "Hesap oluştur",
    profile: "Profili düzenle",
    completeTitle: "Burcunu hesaplamak için doğum tarihini ekle",
    completeDescription:
      "Google ile giriş yaptın. Doğum tarihini eklediğinde ana ekran otomatik olarak burcuna göre açılır.",
    welcome: "Hoş geldin",
    ageLabel: "yaş",
    today: "Bugünün kısa okuması",
    readFull: "Tam yorumuna git",
    loading: "Profilin kontrol ediliyor...",
    unavailable: "Profil bilgisi şu anda alınamadı. Birazdan tekrar dene.",
    retryProfile: "Profili aç",
    contact: "Hesap desteği",
    sections: {
      overview: "Genel",
      love: "Aşk",
      career: "İş",
      money: "Para",
    },
  },
  en: {
    eyebrow: "Personal start",
    guestTitle: "Want your own sign ready every time you visit?",
    guestDescription:
      "Create a free account, save your birth date, and see today's love, work, money, and energy notes for your sign on the homepage.",
    login: "Sign in",
    register: "Create account",
    profile: "Edit profile",
    completeTitle: "Add your birth date to calculate your sign",
    completeDescription:
      "You signed in with Google. Add your birth date and the homepage will open around your sign automatically.",
    welcome: "Welcome",
    ageLabel: "years old",
    today: "Today's quick reading",
    readFull: "Open full reading",
    loading: "Checking your profile...",
    unavailable: "Profile details are unavailable right now. Please try again soon.",
    retryProfile: "Open profile",
    contact: "Account help",
    sections: {
      overview: "Overview",
      love: "Love",
      career: "Work",
      money: "Money",
    },
  },
};

function truncateText(value, maxLength = 128) {
  if (!value || value.length <= maxLength) {
    return value || "";
  }

  return `${value.slice(0, maxLength - 1).trim()}...`;
}

export function PersonalHomePanel({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const storedProfile = readStoredProfile();

    if (storedProfile) {
      setUser(storedProfile);
    }

    const params = new URLSearchParams(window.location.search);
    const shouldRefresh = params.get("auth") === "google" || (!storedProfile && mayHaveSession());

    if (!shouldRefresh) {
      return;
    }

    let active = true;

    async function refreshProfile() {
      setStatus("loading");

      try {
        const response = await fetch(`/api/auth/me?lang=${lang}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Profile request failed.");
        }

        const payload = await response.json();

        if (!active) {
          return;
        }

        if (payload.user) {
          writeStoredProfile(payload.user);
          window.dispatchEvent(new Event("astro-va:auth"));
          setUser(payload.user);
        } else {
          clearStoredProfile();
          setUser(null);
        }

        setStatus("idle");
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    }

    refreshProfile();

    return () => {
      active = false;
    };
  }, [lang]);

  const readingSections = useMemo(
    () =>
      ["overview", "love", "career", "money"]
        .map((key) => ({
          key,
          label: copy.sections[key],
          value: truncateText(user?.daily?.[key]),
        }))
        .filter((item) => item.value),
    [copy.sections, user],
  );

  if (status === "loading" && !user) {
    return (
      <section className="personal-panel grid gap-3 p-5 sm:p-6" aria-live="polite">
        <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
        <p className="text-sm leading-7 text-muted">{copy.loading}</p>
      </section>
    );
  }

  if (user?.id && !user.zodiac) {
    return (
      <section className="personal-panel grid gap-4 p-5 sm:p-6">
        <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
        <div>
          <h2 className="display-font text-2xl font-semibold text-foreground">
            {copy.completeTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            {copy.completeDescription}
          </p>
        </div>
        <Link href={`/${lang}/profile`} className="button-primary focus-ring px-5 py-3 text-sm sm:w-fit">
          {copy.profile}
        </Link>
      </section>
    );
  }

  if (user?.zodiac) {
    return (
      <section className="personal-panel grid gap-5 p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
              {copy.welcome}, {user.name}. {user.zodiac.name} {user.zodiac.glyph}
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              {user.age ? `${user.age} ${copy.ageLabel} / ` : ""}
              {user.zodiac.dateRange} / {user.zodiac.element} / {user.zodiac.vibe}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href={user.zodiac.path} className="button-primary focus-ring px-5 py-3 text-sm">
              {copy.readFull}
            </Link>
            <Link href={`/${lang}/profile`} className="button-secondary focus-ring px-5 py-3 text-sm">
              {copy.profile}
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-foreground">{copy.today}</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {readingSections.map((section) => (
              <article key={section.key} className="cosmic-card px-4 py-4">
                <h3 className="text-sm font-bold text-foreground">{section.label}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{section.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className="personal-panel grid gap-4 p-5 sm:p-6">
        <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
        <div>
          <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
            {copy.completeTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            {copy.unavailable}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/${lang}/profile`} className="button-primary focus-ring px-5 py-3 text-sm">
            {copy.retryProfile}
          </Link>
          <Link href={`/${lang}/contact?topic=account`} className="button-secondary focus-ring px-5 py-3 text-sm">
            {copy.contact}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="personal-panel grid gap-4 p-5 sm:p-6">
      <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
      <div>
        <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
          {copy.guestTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
          {copy.guestDescription}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href={`/${lang}/login?mode=register`} className="button-primary focus-ring px-5 py-3 text-sm">
          {copy.register}
        </Link>
        <Link href={`/${lang}/login`} className="button-secondary focus-ring px-5 py-3 text-sm">
          {copy.login}
        </Link>
      </div>
    </section>
  );
}
