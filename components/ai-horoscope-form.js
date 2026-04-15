"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AiHoroscopeForm({ lang, copy, viewerEmail, profile }) {
  const router = useRouter();
  const [birthDate, setBirthDate] = useState(profile?.birthDate || "");
  const [birthTime, setBirthTime] = useState(profile?.birthTime || "");
  const [state, setState] = useState({
    loading: false,
    error: "",
    text: "",
    cached: false,
    limitReached: false,
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setState({
      loading: true,
      error: "",
      text: "",
      cached: false,
      limitReached: false,
    });

    try {
      const response = await fetch("/api/ai-horoscope", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: lang,
          birthDate,
          birthTime,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.loginRequired) {
          router.push(`/${lang}/login`);
          return;
        }

        if (data.profileRequired) {
          router.push(`/${lang}/profile`);
          return;
        }

        setState({
          loading: false,
          error:
            data.message ||
            (lang === "tr"
              ? "AI yorumu oluşturulamadı. Lütfen tekrar deneyin."
              : "Unable to generate horoscope. Please try again."),
          text: data.text || "",
          cached: Boolean(data.cached),
          limitReached: Boolean(data.limitReached),
        });

        return;
      }

      setState({
        loading: false,
        error: "",
        text: data.text,
        cached: Boolean(data.cached),
        limitReached: false,
      });
    } catch (error) {
      setState({
        loading: false,
        error:
          error.message ||
          (lang === "tr"
            ? "Bağlantı kurulamadı. Lütfen tekrar deneyin."
            : "Connection failed. Please try again."),
        text: "",
        cached: false,
        limitReached: false,
      });
    }
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.form.birthDate}
          <input
            type="date"
            required
            value={birthDate}
            onChange={(event) => setBirthDate(event.target.value)}
            className="input-field"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.form.birthTime}
          <input
            type="time"
            value={birthTime}
            onChange={(event) => setBirthTime(event.target.value)}
            className="input-field"
          />
        </label>

        <p className="text-sm leading-7 text-muted">{copy.form.helper}</p>

        {profile?.focusArea ? (
          <p className="rounded-[1rem] border border-line bg-surface-strong px-4 py-3 text-sm leading-7 text-muted">
            {lang === "tr"
              ? "Kişisel profilindeki odak, ilişki durumu ve ton tercihi bu yoruma dahil edilecek."
              : "Your profile focus, relationship status, and tone preference will be included in this reading."}
          </p>
        ) : null}

        {!viewerEmail ? (
          <p className="text-sm leading-7 text-muted">
            {copy.loginPrompt}{" "}
            <Link
              href={`/${lang}/login`}
              className="focus-ring rounded-md font-semibold text-foreground underline decoration-line/60 underline-offset-4 transition hover:decoration-accent/60"
            >
              {lang === "tr" ? "Giriş yap" : "Sign in"}
            </Link>
          </p>
        ) : null}

        {viewerEmail && !profile?.focusArea ? (
          <p className="text-sm leading-7 text-muted">
            {lang === "tr"
              ? "Daha kişisel yorumlar için kısa profilini tamamla:"
              : "Complete your short profile for more personal readings:"}{" "}
            <Link
              href={`/${lang}/profile`}
              className="focus-ring rounded-md font-semibold text-foreground underline decoration-line/60 underline-offset-4 transition hover:decoration-accent/60"
            >
              {lang === "tr" ? "Profilimi tamamla" : "Complete profile"}
            </Link>
          </p>
        ) : null}

        <button
          type="submit"
          disabled={state.loading}
          className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state.loading ? copy.form.loading : copy.form.submit}
        </button>
      </form>

      {state.text ? (
        <div className="glass-panel rounded-[1.75rem] p-6">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="display-font text-2xl font-semibold text-foreground">
              {copy.resultTitle}
            </h3>
            {state.cached ? (
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
                {copy.cachedBadge}
              </span>
            ) : null}
          </div>
          <p className="mt-4 text-sm leading-7 text-foreground sm:text-base">
            {state.text}
          </p>
        </div>
      ) : null}

      {state.error && !state.limitReached ? (
        <p className="text-sm text-rose-600">{state.error}</p>
      ) : null}

      {state.limitReached ? (
        <div className="glass-panel rounded-[1.75rem] p-6">
          <h3 className="display-font text-2xl font-semibold text-foreground">
            {copy.limitTitle}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {copy.limitDescription}
          </p>
          <Link
            href={`/${lang}/premium`}
            className="button-secondary focus-ring mt-5 inline-flex px-6 py-3 text-sm"
          >
            {copy.upgradeCta}
          </Link>
          {state.text ? (
            <p className="mt-4 text-sm leading-7 text-foreground">{state.text}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
