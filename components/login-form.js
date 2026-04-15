"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm({ lang, copy }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({
    loading: false,
    error: "",
    success: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({
      loading: true,
      error: "",
      success: "",
    });

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      setStatus({
        loading: false,
        error: "",
        success: copy.success,
      });

      router.refresh();
      router.push(`/${lang}/profile`);
    } catch (error) {
      setStatus({
        loading: false,
        error: error.message,
        success: "",
      });
    }
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-3">
        <a
          href={`/api/auth/google?lang=${lang}`}
          className="focus-ring flex items-center justify-center gap-2 rounded-full border border-line bg-surface-strong px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-surface"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-base">
            G
          </span>
          {lang === "tr" ? "Google ile giriş yap" : "Continue with Google"}
        </a>

        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            {lang === "tr" ? "veya" : "or"}
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.emailLabel}
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="input-field"
            placeholder="name@example.com"
          />
        </label>

        <button
          type="submit"
          disabled={status.loading}
          className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status.loading ? "..." : copy.submit}
        </button>

        {status.error ? (
          <p className="text-sm text-rose-400">{status.error}</p>
        ) : null}
        {status.success ? (
          <p className="text-sm text-accent">{status.success}</p>
        ) : null}
      </form>
    </div>
  );
}
