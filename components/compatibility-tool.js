"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { ToolShareButton } from "@/components/tool-share-button";
import { getCompatibilityResult, getTodayShareKey } from "@/lib/tool-results";

export function CompatibilityTool({ copy, shareCopy, language }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [firstName, setFirstName] = useState(searchParams.get("a") || "");
  const [secondName, setSecondName] = useState(searchParams.get("b") || "");
  const resultDate = searchParams.get("d") || getTodayShareKey();

  const result =
    searchParams.get("a") && searchParams.get("b")
      ? getCompatibilityResult(
          searchParams.get("a"),
          searchParams.get("b"),
          language,
          resultDate,
        )
      : null;

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("a", firstName);
    params.set("b", secondName);
    params.set("d", getTodayShareKey());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.fields.firstName}
          <input
            type="text"
            required
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="input-field"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.fields.secondName}
          <input
            type="text"
            required
            value={secondName}
            onChange={(event) => setSecondName(event.target.value)}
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

      {result ? (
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
      ) : null}
    </div>
  );
}
