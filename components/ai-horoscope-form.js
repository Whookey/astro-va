"use client";

import { useMemo, useState } from "react";

import { getZodiacByKey } from "@/lib/zodiac";

function getZodiacFromBirthDate(birthDate) {
  const [, monthValue, dayValue] = birthDate.split("-").map(Number);
  const marker = monthValue * 100 + dayValue;

  if (marker >= 321 && marker <= 419) return "aries";
  if (marker >= 420 && marker <= 520) return "taurus";
  if (marker >= 521 && marker <= 620) return "gemini";
  if (marker >= 621 && marker <= 722) return "cancer";
  if (marker >= 723 && marker <= 822) return "leo";
  if (marker >= 823 && marker <= 922) return "virgo";
  if (marker >= 923 && marker <= 1022) return "libra";
  if (marker >= 1023 && marker <= 1121) return "scorpio";
  if (marker >= 1122 && marker <= 1221) return "sagittarius";
  if (marker >= 1222 || marker <= 119) return "capricorn";
  if (marker >= 120 && marker <= 218) return "aquarius";
  return "pisces";
}

function isValidBirthDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() + 1 === month &&
    date.getUTCDate() === day &&
    date <= new Date()
  );
}

function buildReading({ lang, form, zodiac }) {
  const name = form.name.trim() || (lang === "tr" ? "Sevgili okur" : "Dear reader");
  const focusLabels = Object.fromEntries(form.focusOptions);
  const toneLabels = Object.fromEntries(form.toneOptions);
  const focus = focusLabels[form.focusArea] || form.focusArea;
  const tone = toneLabels[form.tone] || form.tone;
  const timePhrase = form.birthTime
    ? lang === "tr"
      ? `${form.birthTime} saati`
      : `${form.birthTime}`
    : lang === "tr"
      ? "belirtilmeyen doğum saati"
      : "an unspecified birth time";

  if (lang === "tr") {
    return `${name}, doğum tarihin ${zodiac.names.tr} enerjisini öne çıkarıyor ve bugün ${focus.toLowerCase()} alanında daha sade bir seçim istiyor. ${timePhrase} bu yorumu kesinleştirmez; sadece ritmini düşünmek için sembolik bir kapı açar. ${zodiac.vibe.tr.toLowerCase()} temasını koru: önce bedenini ve dikkatini toparla, sonra tek bir net adım seç. ${tone.toLowerCase()} bir tonla bakarsan, günün mesajı şu: kendini zorlamadan dürüstleştiğinde hem ilişkilerde hem işlerinde daha temiz bir akış başlar.`;
  }

  return `${name}, your birth date highlights ${zodiac.names.en} energy, and today asks for a cleaner choice around ${focus.toLowerCase()}. ${timePhrase} does not make the reading absolute; it simply opens a symbolic way to notice your rhythm. Keep the theme of ${zodiac.vibe.en.toLowerCase()}: steady your body and attention first, then choose one clear next step. With a ${tone.toLowerCase()} tone, the message is this: when you become honest without forcing yourself, relationships and work both start to move with less friction.`;
}

const helperCopy = {
  en: {
    emptyTitle: "Your reflection will appear here",
    empty:
      "Choose a focus and tone, then create a short note you can use as a calm check-in.",
    loading: "Preparing your personal reflection...",
  },
  tr: {
    emptyTitle: "Yansıman burada görünecek",
    empty:
      "Odak ve ton seç, sonra sakin bir kontrol gibi kullanabileceğin kısa notu oluştur.",
    loading: "Kişisel yansıman hazırlanıyor...",
  },
};

export function AiHoroscopeForm({ lang, copy }) {
  const helper = helperCopy[lang] || helperCopy.en;
  const [form, setForm] = useState({
    name: "",
    birthDate: "",
    birthTime: "",
    focusArea: "energy",
    tone: "soft",
  });
  const [status, setStatus] = useState({ mode: "idle", error: "", text: "" });

  const focusOptions = copy.form.options.focusArea;
  const toneOptions = copy.form.options.tone;
  const zodiac = useMemo(
    () => (isValidBirthDate(form.birthDate) ? getZodiacByKey(getZodiacFromBirthDate(form.birthDate)) : null),
    [form.birthDate],
  );

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValidBirthDate(form.birthDate) || !zodiac) {
      setStatus({ mode: "error", error: copy.invalidDate, text: "" });
      return;
    }

    setStatus({ mode: "loading", error: "", text: "" });

    window.requestAnimationFrame(() => {
      const text = buildReading({
        lang,
        form: {
          ...form,
          focusOptions,
          toneOptions,
        },
        zodiac,
      });

      window.localStorage.setItem(
        "astro-va:personal-reading",
        JSON.stringify({ ...form, text, zodiac: zodiac.key, createdAt: new Date().toISOString() }),
      );
      setStatus({ mode: "success", error: "", text });
    });
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="ai-name">
          {copy.form.name}
        </label>
        <input
          id="ai-name"
          name="name"
          type="text"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className="input-field"
          autoComplete="given-name"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm font-medium text-foreground" htmlFor="ai-birth-date">
              {copy.form.birthDate}
            </label>
            <input
              id="ai-birth-date"
              name="birthDate"
              type="date"
              required
              value={form.birthDate}
              onChange={(event) => updateField("birthDate", event.target.value)}
              className="input-field"
              aria-invalid={status.mode === "error" && Boolean(status.error)}
              aria-describedby={status.error ? "ai-horoscope-error" : undefined}
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-foreground" htmlFor="ai-birth-time">
              {copy.form.birthTime}
            </label>
            <input
              id="ai-birth-time"
              name="birthTime"
              type="time"
              value={form.birthTime}
              onChange={(event) => updateField("birthTime", event.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm font-medium text-foreground" htmlFor="ai-focus-area">
              {copy.form.focusArea}
            </label>
            <select
              id="ai-focus-area"
              name="focusArea"
              value={form.focusArea}
              onChange={(event) => updateField("focusArea", event.target.value)}
              className="input-field"
            >
              {focusOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-foreground" htmlFor="ai-tone">
              {copy.form.tone}
            </label>
            <select
              id="ai-tone"
              name="tone"
              value={form.tone}
              onChange={(event) => updateField("tone", event.target.value)}
              className="input-field"
            >
              {toneOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-sm leading-7 text-muted">{copy.form.helper}</p>

        <button
          type="submit"
          disabled={status.mode === "loading"}
          className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status.mode === "loading" ? helper.loading : copy.form.submit}
        </button>
      </form>

      <div aria-live="polite">
        {status.mode === "loading" ? (
          <section className="rounded-lg border border-line bg-surface-strong p-5" role="status">
            <h2 className="display-font text-2xl font-semibold text-foreground">
              {copy.resultTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{helper.loading}</p>
          </section>
        ) : status.error ? (
          <p
            id="ai-horoscope-error"
            className="rounded-lg border border-red-300/40 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            role="alert"
          >
            {status.error}
          </p>
        ) : status.text ? (
          <section className="rounded-lg border border-line bg-surface-strong p-5" role="status">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="display-font text-2xl font-semibold text-foreground">
                {copy.resultTitle}
              </h2>
              {zodiac ? (
                <span className="rounded-lg bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-strong">
                  {zodiac.names[lang]}
                </span>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-7 text-foreground sm:text-base">
              {status.text}
            </p>
            <button
              type="button"
              onClick={() => setStatus({ mode: "idle", error: "", text: "" })}
              className="button-secondary focus-ring mt-5 px-5 py-3 text-sm"
            >
              {copy.resetCta}
            </button>
          </section>
        ) : (
          <section className="rounded-lg border border-line bg-surface-strong p-5">
            <h2 className="display-font text-xl font-semibold text-foreground">
              {helper.emptyTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{helper.empty}</p>
          </section>
        )}
      </div>
    </div>
  );
}
