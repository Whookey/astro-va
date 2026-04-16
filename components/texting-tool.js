"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { ToolShareButton } from "@/components/tool-share-button";
import { getTextingResult, getTodayShareKey } from "@/lib/tool-results";

const helperCopy = {
  en: {
    placeholder: "Name or nickname",
    empty: "Enter a name to reveal a playful message prediction for today.",
    error: "Enter at least two characters.",
  },
  tr: {
    placeholder: "İsim veya takma ad",
    empty: "Bugünün eğlenceli mesaj tahminini görmek için bir isim yaz.",
    error: "En az iki karakter gir.",
  },
};

export function TextingTool({ copy, shareCopy, language }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialName = searchParams.get("name") || "";
  const initialDate = searchParams.get("d") || getTodayShareKey();
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");
  const helper = helperCopy[language] || helperCopy.en;

  const result = initialName
    ? getTextingResult(initialName, language, initialDate)
    : null;

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError(helper.error);
      return;
    }

    setError("");
    const params = new URLSearchParams(searchParams.toString());
    params.set("name", trimmedName);
    params.set("d", getTodayShareKey());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.fields.name}
          <input
            type="text"
            required
            minLength={2}
            maxLength={40}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={helper.placeholder}
            className="input-field"
          />
        </label>
        <button
          type="submit"
          className="button-primary focus-ring px-6 py-3 text-sm"
        >
          {copy.submit}
        </button>
      </form>

      {error ? (
        <p className="rounded-lg border border-red-300/40 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="rounded-lg border border-line bg-surface-strong p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="display-font text-2xl font-semibold text-foreground">
              {copy.resultTitle}
            </h3>
            <ToolShareButton copy={shareCopy} />
          </div>
          <p className="mt-4 text-xl font-semibold text-accent-strong">
            {result.title}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">{result.description}</p>
        </div>
      ) : (
        <p className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm leading-7 text-muted">
          {helper.empty}
        </p>
      )}
    </div>
  );
}
