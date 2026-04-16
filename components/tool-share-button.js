"use client";

import { useState } from "react";

export function ToolShareButton({ copy }) {
  const [status, setStatus] = useState("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 1800);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="button-secondary focus-ring px-5 py-2.5 text-sm"
      aria-live="polite"
    >
      {status === "copied" ? copy.copied : status === "error" ? copy.error || copy.button : copy.button}
    </button>
  );
}
