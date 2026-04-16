"use client";

import { useEffect, useState } from "react";

import { ToolShareButton } from "@/components/tool-share-button";
import { getCompatibilityResult, getTodayShareKey } from "@/lib/tool-results";

const helperCopy = {
  en: {
    firstPlaceholder: "First name",
    secondPlaceholder: "Second name",
    inputHelp: "Use names as a playful prompt. The useful part is the conversation after the score.",
    emptyTitle: "Two names, one light prompt",
    empty: "The score and note will appear here without storing the names on the server.",
    loading: "Calculating the compatibility note...",
    error: "Enter at least two characters for both names.",
  },
  tr: {
    firstPlaceholder: "Birinci isim",
    secondPlaceholder: "İkinci isim",
    inputHelp: "İsimleri hafif bir başlangıç gibi kullan. Asıl fayda skordan sonraki konuşmada.",
    emptyTitle: "İki isim, hafif bir soru",
    empty: "Skor ve not burada görünecek; isimler sunucuda saklanmaz.",
    loading: "Uyum notu hesaplanıyor...",
    error: "İki isim için de en az iki karakter gir.",
  },
};

function updateResultUrl(firstName, secondName, dateKey) {
  const params = new URLSearchParams(window.location.search);
  params.set("a", firstName);
  params.set("b", secondName);
  params.set("d", dateKey);
  window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
}

export function CompatibilityTool({ copy, shareCopy, language }) {
  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("idle");
  const helper = helperCopy[language] || helperCopy.en;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryFirstName = params.get("a") || "";
    const querySecondName = params.get("b") || "";

    if (!queryFirstName || !querySecondName) {
      return;
    }

    const dateKey = params.get("d") || getTodayShareKey();
    const frame = window.requestAnimationFrame(() => {
      setFirstName(queryFirstName);
      setSecondName(querySecondName);
      setResult(getCompatibilityResult(queryFirstName, querySecondName, language, dateKey));
      setStatus("success");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [language]);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedFirstName = firstName.trim();
    const trimmedSecondName = secondName.trim();

    if (trimmedFirstName.length < 2 || trimmedSecondName.length < 2) {
      setError(helper.error);
      setStatus("error");
      setResult(null);
      return;
    }

    setError("");
    setStatus("loading");

    window.requestAnimationFrame(() => {
      const dateKey = getTodayShareKey();
      updateResultUrl(trimmedFirstName, trimmedSecondName, dateKey);
      setResult(
        getCompatibilityResult(
          trimmedFirstName,
          trimmedSecondName,
          language,
          dateKey,
        ),
      );
      setStatus("success");
    });
  }

  return (
    <div className="grid gap-5">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4"
        method="GET"
        aria-describedby="compatibility-tool-help"
        noValidate
      >
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="compatibility-first-name">
          {copy.fields.firstName}
        </label>
        <input
          id="compatibility-first-name"
          name="a"
          type="text"
          required
          minLength={2}
          maxLength={40}
          value={firstName}
          onChange={(event) => {
            setFirstName(event.target.value);
            setError("");
          }}
          placeholder={helper.firstPlaceholder}
          className="input-field"
          autoComplete="given-name"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "compatibility-tool-error compatibility-tool-help" : "compatibility-tool-help"}
        />
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="compatibility-second-name">
          {copy.fields.secondName}
        </label>
        <input
          id="compatibility-second-name"
          name="b"
          type="text"
          required
          minLength={2}
          maxLength={40}
          value={secondName}
          onChange={(event) => {
            setSecondName(event.target.value);
            setError("");
          }}
          placeholder={helper.secondPlaceholder}
          className="input-field"
          autoComplete="given-name"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "compatibility-tool-error compatibility-tool-help" : "compatibility-tool-help"}
        />
        <p id="compatibility-tool-help" className="text-sm leading-6 text-muted">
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
          id="compatibility-tool-error"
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
              %{result.score}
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
