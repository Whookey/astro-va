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

function getFormErrors(form, isRegister, copy) {
  const errors = {};

  if (!isValidEmail(form.email)) {
    errors.email = copy.errors.invalid_email;
  }

  if (form.password.length < 8) {
    errors.password = copy.errors.weak_password;
  }

  if (isRegister && !form.name.trim()) {
    errors.name = copy.errors.invalid_profile;
  }

  if (isRegister && !isValidBirthDate(form.birthDate)) {
    errors.birthDate = copy.errors.invalid_profile;
  }

  return errors;
}

function describeBy(...ids) {
  const value = ids.filter(Boolean).join(" ");

  return value || undefined;
}

function getInputClass(hasError) {
  return `input-field ${hasError ? "border-red-300 bg-red-50/70" : ""}`;
}

export function LoginPanel({
  lang,
  copy,
  initialMode = "login",
  oauthErrorCode = "",
  googleAuthAvailable = false,
}) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode === "register" ? "register" : "login");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [oauthError, setOauthError] = useState(
    oauthErrorCode ? getAuthErrorMessage(copy, oauthErrorCode) : "",
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
  });

  const isRegister = mode === "register";
  const modeHelper = isRegister ? copy.registerHelper : copy.loginHelper;
  const visibleFeedback = useMemo(
    () => (status === "success" ? copy.success : message || oauthError),
    [copy.success, message, oauthError, status],
  );
  const feedbackId = "auth-form-feedback";
  const passwordHelpId = "auth-password-help";
  const isBusy = status === "loading";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("mode") === "register") {
      setMode("register");
    }

    const errorCode = params.get("error");

    if (errorCode) {
      setOauthError(getAuthErrorMessage(copy, errorCode));
      setStatus("error");
    }
  }, [copy]);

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

    if (message === copy.errors.form_summary) {
      setMessage("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setOauthError("");

    const nextFieldErrors = getFormErrors(form, isRegister, copy);

    if (Object.keys(nextFieldErrors).length) {
      setFieldErrors(nextFieldErrors);
      setStatus("error");
      setMessage(copy.errors.form_summary);
      return;
    }

    setFieldErrors({});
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
      setStatus("success");
      router.push(`/${lang}`);
    } catch (error) {
      setStatus("error");
      setMessage(error.message || copy.errors.default);
    }
  }

  return (
    <section className="glass-panel p-5 sm:p-6" aria-labelledby="auth-panel-title">
      <div>
        <p className="eyebrow">{isRegister ? copy.registerTab : copy.loginTab}</p>
        <h2 id="auth-panel-title" className="display-font mt-3 text-2xl font-semibold text-foreground">
          {copy.panelTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{modeHelper}</p>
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
              setFieldErrors({});
              setStatus("idle");
            }}
            className={`focus-ring min-h-11 rounded-lg px-3 py-2 text-sm font-bold transition ${
              mode === id ? "bg-foreground text-background" : "text-foreground hover:bg-surface"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {googleAuthAvailable ? (
        <Link
          href={`/api/auth/google?lang=${lang}`}
          className="button-secondary focus-ring mt-4 w-full px-5 py-3 text-sm"
        >
          {copy.google}
        </Link>
      ) : (
        <p className="mt-4 rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm leading-6 text-muted">
          {copy.errors.google_config}
        </p>
      )}

      <form
        id="auth-form"
        onSubmit={handleSubmit}
        className="mt-4 grid gap-3"
        aria-busy={isBusy}
        aria-describedby={visibleFeedback ? feedbackId : undefined}
        noValidate
      >
        <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="auth-email">
          {copy.email}
        </label>
        <input
          id="auth-email"
          name="email"
          className={getInputClass(Boolean(fieldErrors.email))}
          type="email"
          autoComplete="email"
          inputMode="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={describeBy(fieldErrors.email ? "auth-email-error" : null)}
          required
        />
        {fieldErrors.email ? (
          <p id="auth-email-error" className="text-sm leading-6 text-red-700" role="alert">
            {fieldErrors.email}
          </p>
        ) : null}

        <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="auth-password">
          {copy.password}
        </label>
        <input
          id="auth-password"
          name="password"
          className={getInputClass(Boolean(fieldErrors.password))}
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={8}
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={describeBy(passwordHelpId, fieldErrors.password ? "auth-password-error" : null)}
          required
        />
        <p id={passwordHelpId} className="text-xs leading-5 text-muted">{copy.helper}</p>
        {fieldErrors.password ? (
          <p id="auth-password-error" className="text-sm leading-6 text-red-700" role="alert">
            {fieldErrors.password}
          </p>
        ) : null}

        {isRegister ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-2 sm:col-span-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="auth-name">
                {copy.name}
              </label>
              <input
                id="auth-name"
                name="name"
                className={getInputClass(Boolean(fieldErrors.name))}
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={describeBy(fieldErrors.name ? "auth-name-error" : null)}
                required
              />
              {fieldErrors.name ? (
                <p id="auth-name-error" className="text-sm leading-6 text-red-700" role="alert">
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="auth-birth-date">
                {copy.birthDate}
              </label>
              <input
                id="auth-birth-date"
                name="birthDate"
                className={getInputClass(Boolean(fieldErrors.birthDate))}
                type="date"
                value={form.birthDate}
                onChange={(event) => updateField("birthDate", event.target.value)}
                aria-invalid={Boolean(fieldErrors.birthDate)}
                aria-describedby={describeBy(fieldErrors.birthDate ? "auth-birth-date-error" : null)}
                required
              />
              {fieldErrors.birthDate ? (
                <p id="auth-birth-date-error" className="text-sm leading-6 text-red-700" role="alert">
                  {fieldErrors.birthDate}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="auth-birth-time">
                {copy.birthTime}
              </label>
              <input
                id="auth-birth-time"
                name="birthTime"
                className="input-field"
                type="time"
                value={form.birthTime}
                onChange={(event) => updateField("birthTime", event.target.value)}
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="auth-birth-place">
                {copy.birthPlace}
              </label>
              <input
                id="auth-birth-place"
                name="birthPlace"
                className="input-field"
                type="text"
                autoComplete="address-level2"
                value={form.birthPlace}
                onChange={(event) => updateField("birthPlace", event.target.value)}
              />
            </div>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isBusy || status === "success"}
          className="button-primary focus-ring px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isBusy
            ? copy.loading
            : isRegister
              ? copy.registerSubmit
              : copy.loginSubmit}
        </button>

        {visibleFeedback ? (
          <p
            id={feedbackId}
            className={`rounded-lg px-4 py-3 text-sm leading-6 ${
              status === "success"
                ? "border border-accent/30 bg-accent-soft text-accent-strong"
                : "border border-red-300/40 bg-red-50 text-red-700"
            }`}
            role={status === "success" ? "status" : "alert"}
          >
            {visibleFeedback}
          </p>
        ) : null}
      </form>

      <div className="mt-4 rounded-lg border border-line bg-surface-strong px-4 py-3">
        <h3 className="text-sm font-bold text-foreground">{copy.helpTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{copy.help}</p>
      </div>

      <div className="mt-3 rounded-lg border border-line bg-surface-strong px-4 py-3">
        <h3 className="text-sm font-bold text-foreground">{copy.recoveryTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{copy.recovery}</p>
        <Link
          prefetch={false}
          href={`/${lang}/contact?topic=account`}
          className="focus-ring mt-3 inline-flex min-h-11 items-center rounded-lg text-sm font-bold text-accent-strong underline-offset-4 hover:underline"
        >
          {copy.recoveryCta}
        </Link>
      </div>

      <p className="mt-4 text-xs leading-6 text-muted">{copy.privacy}</p>
    </section>
  );
}
