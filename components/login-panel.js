"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { writeStoredProfile } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/login-copy";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidBirthDate(value) {
  if (!value) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);

  return !Number.isNaN(date.getTime()) && date <= new Date();
}

function getInitialModeFromUrl() {
  if (typeof window === "undefined") {
    return "login";
  }

  return new URLSearchParams(window.location.search).get("mode") === "register"
    ? "register"
    : "login";
}

export function LoginPanel({ lang, copy }) {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [oauthError, setOauthError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const errorCode = params.get("error");

    setMode(getInitialModeFromUrl());
    setOauthError(errorCode ? getAuthErrorMessage(copy, errorCode) : "");
  }, [copy]);

  const isRegister = mode === "register";
  const visibleError = useMemo(
    () => message || oauthError,
    [message, oauthError],
  );
  const feedbackId = "auth-form-feedback";

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function validateForm() {
    if (!isValidEmail(form.email)) {
      return copy.errors.invalid_email;
    }

    if (form.password.length < 8) {
      return copy.errors.weak_password;
    }

    if (isRegister && (!form.name.trim() || !isValidBirthDate(form.birthDate))) {
      return copy.errors.invalid_profile;
    }

    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setOauthError("");

    const validationError = validateForm();

    if (validationError) {
      setMessage(validationError);
      return;
    }

    setStatus("loading");

    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          email: form.email.trim(),
          name: form.name.trim(),
          birthPlace: form.birthPlace.trim(),
          preferredLocale: lang,
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(getAuthErrorMessage(copy, payload?.error?.code));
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

  return (
    <section className="glass-panel p-5 sm:p-6" aria-labelledby="auth-panel-title">
      <div>
        <p className="eyebrow">{isRegister ? copy.registerTab : copy.loginTab}</p>
        <h2 id="auth-panel-title" className="display-font mt-3 text-2xl font-semibold text-foreground">
          {copy.panelTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{copy.helper}</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg border border-line bg-surface-strong p-1" role="tablist" aria-label={copy.panelTitle}>
        {[
          ["login", copy.loginTab],
          ["register", copy.registerTab],
        ].map(([id, label]) => (
          <button
            key={id}
            id={`auth-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={mode === id}
            aria-controls="auth-form"
            onClick={() => {
              setMode(id);
              setMessage("");
              setOauthError("");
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
        className="button-secondary focus-ring mt-4 w-full px-5 py-3 text-sm"
      >
        {copy.google}
      </Link>

      <form
        id="auth-form"
        onSubmit={handleSubmit}
        className="mt-4 grid gap-3"
        aria-describedby={visibleError ? feedbackId : undefined}
      >
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          {copy.email}
          <input
            className="input-field"
            type="email"
            autoComplete="email"
            inputMode="email"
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
          <p
            id={feedbackId}
            className="rounded-lg border border-red-300/40 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            role="alert"
          >
            {visibleError}
          </p>
        ) : null}
      </form>

      <p className="mt-4 text-xs leading-6 text-muted">{copy.privacy}</p>
    </section>
  );
}
