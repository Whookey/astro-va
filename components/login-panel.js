"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { writeStoredProfile } from "@/lib/auth-client";

const copyByLang = {
  tr: {
    title: "Astro-va hesabına giriş yap",
    description:
      "Doğum tarihini kaydet; ana ekranın burcunu, yaşını ve bugünün kişisel kısa okumasını otomatik açsın.",
    loginTab: "Giriş",
    registerTab: "Hesap oluştur",
    google: "Google ile devam et",
    email: "E-posta",
    password: "Şifre",
    name: "Adın",
    birthDate: "Doğum tarihin",
    birthTime: "Doğum saatin (isteğe bağlı)",
    birthPlace: "Doğduğun şehir (isteğe bağlı)",
    loginSubmit: "Giriş yap",
    registerSubmit: "Hesap oluştur",
    loading: "Kontrol ediliyor...",
    helper:
      "Şifre en az 8 karakter olmalı. Astroloji içerikleri eğlence ve farkındalık amaçlıdır.",
    errors: {
      google_config:
        "Google girişi için Netlify ortam değişkenleri henüz bağlanmamış.",
      google_state: "Google oturumu doğrulanamadı. Lütfen tekrar dene.",
      google_token: "Google oturumu tamamlanamadı. Lütfen tekrar dene.",
      google_user: "Google profil bilgisi alınamadı.",
      google_unavailable: "Google girişi şu anda kullanılamıyor.",
      invalid_email: "Geçerli bir e-posta adresi gir.",
      weak_password: "Şifre en az 8 karakter olmalı.",
      invalid_profile: "Ad ve geçerli doğum tarihi zorunlu.",
      email_exists: "Bu e-posta ile zaten bir hesap var.",
      missing_credentials: "E-posta ve şifre zorunlu.",
      invalid_credentials: "E-posta veya şifre hatalı.",
      auth_unavailable:
        "Hesap sistemi şu anda kullanılamıyor. Netlify ortam değişkenlerini kontrol et.",
      default: "İşlem tamamlanamadı. Bilgileri kontrol edip tekrar dene.",
    },
  },
  en: {
    title: "Sign in to Astro-va",
    description:
      "Save your birth date so the homepage can open with your sign, age, and today's personal quick reading.",
    loginTab: "Sign in",
    registerTab: "Create account",
    google: "Continue with Google",
    email: "Email",
    password: "Password",
    name: "Your name",
    birthDate: "Birth date",
    birthTime: "Birth time (optional)",
    birthPlace: "Birth city (optional)",
    loginSubmit: "Sign in",
    registerSubmit: "Create account",
    loading: "Checking...",
    helper:
      "Password must be at least 8 characters. Astrology content is for entertainment and reflection.",
    errors: {
      google_config:
        "Google sign-in environment variables are not connected in Netlify yet.",
      google_state: "Google session could not be verified. Please try again.",
      google_token: "Google sign-in could not be completed. Please try again.",
      google_user: "Google profile details could not be loaded.",
      google_unavailable: "Google sign-in is unavailable right now.",
      invalid_email: "Enter a valid email address.",
      weak_password: "Password must be at least 8 characters.",
      invalid_profile: "Name and a valid birth date are required.",
      email_exists: "An account already exists for this email.",
      missing_credentials: "Email and password are required.",
      invalid_credentials: "Email or password is incorrect.",
      auth_unavailable:
        "The account system is unavailable. Check the Netlify environment variables.",
      default: "The request could not be completed. Check the details and try again.",
    },
  },
};

function getInitialMode(searchParams) {
  return searchParams.get("mode") === "register" ? "register" : "login";
}

export function LoginPanel({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState(() => getInitialMode(searchParams));
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
  });
  const oauthError = searchParams.get("error");

  const visibleError = useMemo(() => {
    if (message) {
      return message;
    }

    return oauthError ? copy.errors[oauthError] || copy.errors.default : "";
  }, [copy.errors, message, oauthError]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(endpoint, {
        method: "POST",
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
        throw new Error(copy.errors[payload?.error?.code] || copy.errors.default);
      }

      writeStoredProfile(payload.user);
      window.dispatchEvent(new Event("astro-va:auth"));
      router.push(`/${lang}`);
    } catch (error) {
      setMessage(error.message || copy.errors.default);
    } finally {
      setStatus("idle");
    }
  }

  const isRegister = mode === "register";

  return (
    <section className="auth-panel mx-auto grid max-w-4xl gap-6 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow">{isRegister ? copy.registerTab : copy.loginTab}</p>
        <h1 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">{copy.description}</p>
        <p className="mt-4 text-xs leading-6 text-muted">{copy.helper}</p>
      </div>

      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-line bg-surface-strong p-1">
          {[
            ["login", copy.loginTab],
            ["register", copy.registerTab],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setMode(id);
                setMessage("");
              }}
              className={`focus-ring min-h-11 rounded-lg px-3 py-2 text-sm font-bold transition ${
                mode === id ? "bg-foreground text-background" : "text-foreground hover:bg-surface"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <Link
          href={`/api/auth/google?lang=${lang}`}
          className="button-secondary focus-ring w-full px-5 py-3 text-sm"
        >
          {copy.google}
        </Link>

        <form onSubmit={handleSubmit} className="grid gap-3">
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.email}
            <input
              className="input-field"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.password}
            <input
              className="input-field"
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={8}
              value={form.password}
              onChange={(event) => updateField("password", event.target.value)}
              required
            />
          </label>

          {isRegister ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-foreground sm:col-span-2">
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
              <label className="grid gap-2 text-sm font-semibold text-foreground sm:col-span-2">
                {copy.birthPlace}
                <input
                  className="input-field"
                  type="text"
                  autoComplete="address-level2"
                  value={form.birthPlace}
                  onChange={(event) => updateField("birthPlace", event.target.value)}
                />
              </label>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={status === "loading"}
            className="button-primary focus-ring px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading"
              ? copy.loading
              : isRegister
                ? copy.registerSubmit
                : copy.loginSubmit}
          </button>

          {visibleError ? (
            <p className="rounded-lg border border-red-300/40 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
              {visibleError}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
