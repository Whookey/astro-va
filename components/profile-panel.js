"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  clearStoredProfile,
  mayHaveSession,
  readStoredProfile,
  writeStoredProfile,
} from "@/lib/auth-client";

const copyByLang = {
  tr: {
    title: "Profilini düzenle",
    description:
      "Doğum bilgilerin ana ekranda burcunu, yaşını ve günlük kısa yorumunu göstermek için kullanılır.",
    completeTitle: "Burcunu hesaplamak için profilini tamamla",
    completeDescription:
      "Google ile giriş yaptın. Kişisel ana ekranını açabilmemiz için adını ve doğum tarihini kaydet.",
    name: "Adın",
    birthDate: "Doğum tarihin",
    birthTime: "Doğum saatin (isteğe bağlı)",
    birthPlace: "Doğduğun şehir (isteğe bağlı)",
    save: "Profili kaydet",
    saving: "Kaydediliyor...",
    logout: "Çıkış yap",
    login: "Giriş yap",
    emptyTitle: "Profilini görmek için giriş yap",
    emptyDescription:
      "Hesabına girince doğum bilgilerini düzenleyebilir ve ana ekranını kişiselleştirebilirsin.",
    success: "Profil güncellendi.",
    error: "Profil güncellenemedi. Bilgileri kontrol edip tekrar dene.",
    invalidProfile: "Ad ve geçmişte kalan geçerli bir doğum tarihi zorunlu.",
    unauthorized: "Oturumun bulunamadı. Profilini düzenlemek için tekrar giriş yap.",
    loadError:
      "Profil bilgisi şu anda alınamadı. Ana sayfaya dönebilir veya birazdan tekrar deneyebilirsin.",
    loading: "Profil bilgisi kontrol ediliyor...",
    retry: "Tekrar dene",
    home: "Ana sayfa",
    contact: "Hesap desteği",
    zodiacTitle: "Hesaplanan burcun",
  },
  en: {
    title: "Edit your profile",
    description:
      "Your birth details are used to show your sign, age, and daily quick reading on the homepage.",
    completeTitle: "Complete your profile to calculate your sign",
    completeDescription:
      "You signed in with Google. Save your name and birth date so we can personalize your homepage.",
    name: "Your name",
    birthDate: "Birth date",
    birthTime: "Birth time (optional)",
    birthPlace: "Birth city (optional)",
    save: "Save profile",
    saving: "Saving...",
    logout: "Sign out",
    login: "Sign in",
    emptyTitle: "Sign in to view your profile",
    emptyDescription:
      "After signing in, you can edit your birth details and personalize the homepage.",
    success: "Profile updated.",
    error: "Profile could not be updated. Check the details and try again.",
    invalidProfile: "Name and a valid past birth date are required.",
    unauthorized: "No active session was found. Sign in again to edit your profile.",
    loadError:
      "Profile details are unavailable right now. You can return home or try again shortly.",
    loading: "Checking profile details...",
    retry: "Try again",
    home: "Home",
    contact: "Account help",
    zodiacTitle: "Calculated sign",
  },
};

function isValidBirthDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return !Number.isNaN(date.getTime()) && date <= new Date();
}

function getProfileErrors(form, copy) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = copy.invalidProfile;
  }

  if (!isValidBirthDate(form.birthDate)) {
    errors.birthDate = copy.invalidProfile;
  }

  return errors;
}

export function ProfilePanel({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [form, setForm] = useState({
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
  });

  useEffect(() => {
    const storedProfile = readStoredProfile();
    const shouldLoadFreshSession =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("complete") === "1";

    if (storedProfile && !shouldLoadFreshSession) {
      setUser(storedProfile);
      setForm({
        name: storedProfile.name || "",
        birthDate: storedProfile.birthDate || "",
        birthTime: storedProfile.birthTime || "",
        birthPlace: storedProfile.birthPlace || "",
      });
      setMessage("");
      setStatus("idle");
      return undefined;
    }

    if (!mayHaveSession() && !shouldLoadFreshSession) {
      setStatus("empty");
      return undefined;
    }

    let active = true;

    async function loadProfile() {
      try {
        const response = await fetch(`/api/profile?lang=${lang}`, { cache: "no-store" });
        const payload = await response.json();

        if (!active) {
          return;
        }

        if (payload.user) {
          writeStoredProfile(payload.user);
          setUser(payload.user);
          setForm({
            name: payload.user.name || "",
            birthDate: payload.user.birthDate || "",
            birthTime: payload.user.birthTime || "",
            birthPlace: payload.user.birthPlace || "",
          });
          setMessage("");
          setStatus("idle");
        } else {
          clearStoredProfile();
          setStatus("empty");
        }
      } catch {
        if (active) {
          setMessage(copy.loadError);
          setStatus("error");
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [copy.loadError, lang, loadAttempt]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (fieldErrors[field]) {
      setFieldErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }

    if (message === copy.invalidProfile || message === copy.success || message === copy.error) {
      setMessage("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const nextFieldErrors = getProfileErrors(form, copy);

    if (Object.keys(nextFieldErrors).length) {
      setFieldErrors(nextFieldErrors);
      setMessage(copy.invalidProfile);
      return;
    }

    setFieldErrors({});
    setStatus("saving");

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          name: form.name.trim(),
          birthPlace: form.birthPlace.trim(),
          preferredLocale: lang,
        }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        if (payload?.error?.code === "not_authenticated") {
          clearStoredProfile();
          setUser(null);
          setMessage(copy.unauthorized);
          setStatus("empty");
          return;
        }

        throw new Error(
          payload?.error?.code === "invalid_profile" ? copy.invalidProfile : copy.error,
        );
      }

      writeStoredProfile(payload.user);
      window.dispatchEvent(new Event("astro-va:auth"));
      setUser(payload.user);
      setMessage(copy.success);
      setStatus("idle");
    } catch (error) {
      setMessage(error.message || copy.error);
      setStatus("idle");
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    clearStoredProfile();
    window.dispatchEvent(new Event("astro-va:auth"));
    router.push(`/${lang}`);
  }

  if (status === "loading") {
    return (
      <section className="auth-panel mx-auto max-w-3xl p-5 sm:p-8" aria-live="polite">
        <p className="eyebrow cosmic-kicker">{copy.zodiacTitle}</p>
        <h1 className="display-font mt-3 text-3xl font-semibold text-foreground">
          {copy.loading}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">{copy.emptyDescription}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href={`/${lang}`} className="button-secondary focus-ring px-5 py-3 text-sm">
            {copy.home}
          </Link>
          <Link href={`/${lang}/login`} className="button-primary focus-ring px-5 py-3 text-sm">
            {copy.login}
          </Link>
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className="auth-panel mx-auto max-w-3xl p-5 sm:p-8">
        <p className="eyebrow cosmic-kicker">{copy.zodiacTitle}</p>
        <h1 className="display-font mt-3 text-3xl font-semibold text-foreground">
          {copy.title}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">{message || copy.loadError}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setLoadAttempt((current) => current + 1);
            }}
            className="button-primary focus-ring px-5 py-3 text-sm"
          >
            {copy.retry}
          </button>
          <Link href={`/${lang}`} className="button-secondary focus-ring px-5 py-3 text-sm">
            {copy.home}
          </Link>
          <Link
            href={`/${lang}/contact?topic=account`}
            className="button-secondary focus-ring px-5 py-3 text-sm"
          >
            {copy.contact}
          </Link>
        </div>
      </section>
    );
  }

  if (status === "empty") {
    return (
      <section className="auth-panel mx-auto max-w-3xl p-5 sm:p-8">
        <h1 className="display-font text-3xl font-semibold text-foreground">
          {copy.emptyTitle}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">{copy.emptyDescription}</p>
        {message ? (
          <p
            className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-6 text-muted"
            role="status"
          >
            {message}
          </p>
        ) : null}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href={`/${lang}/login`} className="button-primary focus-ring px-5 py-3 text-sm sm:w-fit">
            {copy.login}
          </Link>
          <Link
            href={`/${lang}/contact?topic=account`}
            className="button-secondary focus-ring px-5 py-3 text-sm sm:w-fit"
          >
            {copy.contact}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-panel mx-auto grid max-w-5xl gap-6 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow cosmic-kicker">{copy.zodiacTitle}</p>
        <h1 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          {user?.birthDate ? copy.title : copy.completeTitle}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          {user?.birthDate ? copy.description : copy.completeDescription}
        </p>
        {user?.zodiac ? (
          <div className="mt-5 rounded-lg border border-line bg-surface px-4 py-4">
            <p className="display-font text-2xl font-semibold text-foreground">
              {user.zodiac.name} {user.zodiac.glyph}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {user.age ? `${user.age} / ` : ""}
              {user.zodiac.dateRange} / {user.zodiac.vibe}
            </p>
          </div>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3" noValidate>
        <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="profile-name">
          {copy.name}
          <input
            id="profile-name"
            className="input-field"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "profile-name-error" : undefined}
            required
          />
        </label>
        {fieldErrors.name ? (
          <p id="profile-name-error" className="text-sm leading-6 text-red-700" role="alert">
            {fieldErrors.name}
          </p>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className="grid gap-2 text-sm font-semibold text-foreground"
            htmlFor="profile-birth-date"
          >
            {copy.birthDate}
            <input
              id="profile-birth-date"
              className="input-field"
              type="date"
              value={form.birthDate}
              onChange={(event) => updateField("birthDate", event.target.value)}
              aria-invalid={Boolean(fieldErrors.birthDate)}
              aria-describedby={fieldErrors.birthDate ? "profile-birth-date-error" : undefined}
              required
            />
          </label>
          <label
            className="grid gap-2 text-sm font-semibold text-foreground"
            htmlFor="profile-birth-time"
          >
            {copy.birthTime}
            <input
              id="profile-birth-time"
              className="input-field"
              type="time"
              value={form.birthTime}
              onChange={(event) => updateField("birthTime", event.target.value)}
            />
          </label>
        </div>
        {fieldErrors.birthDate ? (
          <p id="profile-birth-date-error" className="text-sm leading-6 text-red-700" role="alert">
            {fieldErrors.birthDate}
          </p>
        ) : null}

        <label
          className="grid gap-2 text-sm font-semibold text-foreground"
          htmlFor="profile-birth-place"
        >
          {copy.birthPlace}
          <input
            id="profile-birth-place"
            className="input-field"
            type="text"
            autoComplete="address-level2"
            value={form.birthPlace}
            onChange={(event) => updateField("birthPlace", event.target.value)}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="submit"
            disabled={status === "saving"}
            className="button-primary focus-ring px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "saving" ? copy.saving : copy.save}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="button-secondary focus-ring px-5 py-3 text-sm"
          >
            {copy.logout}
          </button>
        </div>
        {message ? (
          <p
            className="rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-6 text-muted"
            role={message === copy.success ? "status" : "alert"}
          >
            {message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
