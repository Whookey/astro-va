"use client";

import { useEffect, useState } from "react";

import { ToolShareButton } from "@/components/tool-share-button";
import { getLuckyNumberResult, getTodayShareKey } from "@/lib/tool-results";

const helperCopy = {
  en: {
    placeholder: "Name or nickname",
    inputHelp: "Treat the number as a tiny focus point for the day, not advice for risk.",
    emptyTitle: "Your number is one name away",
    empty: "The daily number and note will appear here with a share link.",
    loading: "Finding today's number...",
    error: "Enter at least two characters.",
  },
  tr: {
    placeholder: "İsim veya takma ad",
    inputHelp: "Sayıyı risk tavsiyesi değil, gün için küçük bir odak noktası gibi kullan.",
    emptyTitle: "Sayın bir isim kadar yakın",
    empty: "Günlük sayı ve not burada paylaşım linkiyle görünecek.",
    loading: "Bugünün sayısı bulunuyor...",
    error: "En az iki karakter gir.",
  },
};

function updateResultUrl(name, dateKey) {
  const params = new URLSearchParams(window.location.search);
  params.set("name", name);
  params.set("d", dateKey);
  window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
}

export function LuckyNumberTool({ copy, shareCopy, language }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("idle");
  const helper = helperCopy[language] || helperCopy.en;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryName = params.get("name") || "";

    if (!queryName) {
      return;
    }

    const dateKey = params.get("d") || getTodayShareKey();
    const frame = window.requestAnimationFrame(() => {
      setName(queryName);
      setResult(getLuckyNumberResult(queryName, language, dateKey));
      setStatus("success");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [language]);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError(helper.error);
      setStatus("error");
      setResult(null);
      return;
    }

    setError("");
    setStatus("loading");

    window.requestAnimationFrame(() => {
      const dateKey = getTodayShareKey();
      updateResultUrl(trimmedName, dateKey);
      setResult(getLuckyNumberResult(trimmedName, language, dateKey));
      setStatus("success");
    });
  }

  return (
    <div className="grid gap-5">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4"
        method="GET"
        aria-describedby="lucky-number-tool-help"
        noValidate
      >
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="lucky-number-name">
          {copy.fields.name}
        </label>
        <input
          id="lucky-number-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={40}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          placeholder={helper.placeholder}
          className="input-field"
          autoComplete="name"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "lucky-number-tool-error lucky-number-tool-help" : "lucky-number-tool-help"}
        />
        <p id="lucky-number-tool-help" className="text-sm leading-6 text-muted">
          {helper.inputHelp}
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? helper.loading : copy.submit}
        </button>
      </form>

      {error ? (
        <p
          id="lucky-number-tool-error"
          className="rounded-lg border border-red-300/40 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div aria-live="polite">
        {status === "loading" ? (
          <div className="rounded-lg border border-line bg-surface-strong p-5" role="status">
            <h3 className="display-font text-2xl font-semibold text-foreground">
              {copy.resultTitle}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">{helper.loading}</p>
          </div>
        ) : result ? (
          <div className="rounded-lg border border-line bg-surface-strong p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="display-font text-2xl font-semibold text-foreground">
                {copy.resultTitle}
              </h3>
              <ToolShareButton copy={shareCopy} />
            </div>
            <p className="mt-4 text-4xl font-semibold text-accent-strong">
              {result.number}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">{result.description}</p>
          </div>
        ) : (
          <div className="rounded-lg border border-line bg-surface-strong p-5">
            <h3 className="display-font text-xl font-semibold text-foreground">
              {helper.emptyTitle}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">{helper.empty}</p>
          </div>
        )}
      </div>
    </div>
  );
}
