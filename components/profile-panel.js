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
    name: "Adın",
    birthDate: "Doğum tarihin",
    birthTime: "Doğum saatin (isteğe bağlı)",
    birthPlace: "Doğduğun şehir (isteğe bağlı)",
    save: "Profili kaydet",
    saving: "Kaydediliyor...",
    logout: "Çıkış yap",
    login: "Giriş yap",
    emptyTitle: "Profilini görmek için giriş yap",
    emptyDescription: "Hesabına girince doğum bilgilerini düzenleyebilir ve ana ekranını kişiselleştirebilirsin.",
    success: "Profil güncellendi.",
    error: "Profil güncellenemedi. Bilgileri kontrol edip tekrar dene.",
    loading: "Profil yükleniyor...",
    zodiacTitle: "Hesaplanan burcun",
  },
  en: {
    title: "Edit your profile",
    description:
      "Your birth details are used to show your sign, age, and daily quick reading on the homepage.",
    name: "Your name",
    birthDate: "Birth date",
    birthTime: "Birth time (optional)",
    birthPlace: "Birth city (optional)",
    save: "Save profile",
    saving: "Saving...",
    logout: "Sign out",
    login: "Sign in",
    emptyTitle: "Sign in to view your profile",
    emptyDescription: "After signing in, you can edit your birth details and personalize the homepage.",
    success: "Profile updated.",
    error: "Profile could not be updated. Check the details and try again.",
    loading: "Loading profile...",
    zodiacTitle: "Calculated sign",
  },
};

export function ProfilePanel({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
  });

  useEffect(() => {
    const storedProfile = readStoredProfile();

    if (storedProfile) {
      setUser(storedProfile);
      setForm({
        name: storedProfile.name || "",
        birthDate: storedProfile.birthDate || "",
        birthTime: storedProfile.birthTime || "",
        birthPlace: storedProfile.birthPlace || "",
      });
      setStatus("idle");
      return;
    }

    if (!mayHaveSession()) {
      setStatus("empty");
      return;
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
          setStatus("idle");
        } else {
          clearStoredProfile();
          setStatus("empty");
        }
      } catch {
        if (active) {
          setStatus("empty");
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [lang]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          preferredLocale: lang,
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(copy.error);
      }

      writeStoredProfile(payload.user);
      window.dispatchEvent(new Event("astro-va:auth"));
      setUser(payload.user);
      setMessage(copy.success);
    } catch (error) {
      setMessage(error.message || copy.error);
    } finally {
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
        <p className="text-sm leading-7 text-muted">{copy.loading}</p>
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
        <Link href={`/${lang}/login`} className="button-primary focus-ring mt-5 px-5 py-3 text-sm sm:w-fit">
          {copy.login}
        </Link>
      </section>
    );
  }

  return (
    <section className="auth-panel mx-auto grid max-w-5xl gap-6 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow">{copy.zodiacTitle}</p>
        <h1 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">{copy.description}</p>
        {user?.zodiac ? (
          <div className="mt-5 rounded-lg border border-line bg-surface px-4 py-4">
            <p className="display-font text-2xl font-semibold text-foreground">
              {user.zodiac.name} {user.zodiac.glyph}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {user.age ? `${user.age} · ` : ""}
              {user.zodiac.dateRange} · {user.zodiac.vibe}
            </p>
          </div>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3">
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          {copy.name}
          <input
            className="input-field"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            required
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.birthDate}
            <input
              className="input-field"
              type="date"
              value={form.birthDate}
              onChange={(event) => updateField("birthDate", event.target.value)}
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.birthTime}
            <input
              className="input-field"
              type="time"
              value={form.birthTime}
              onChange={(event) => updateField("birthTime", event.target.value)}
            />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          {copy.birthPlace}
          <input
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
            role="status"
          >
            {message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
