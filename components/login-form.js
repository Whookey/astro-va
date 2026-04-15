"use client";

import { useSearchParams } from "next/navigation";

export function LoginForm({ lang, copy }) {
  const searchParams = useSearchParams();
  const googleError = searchParams.get("error");

  return (
    <div className="grid gap-5">
      {googleError ? (
        <p className="rounded-[1rem] border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm leading-6 text-rose-100">
          {lang === "tr"
            ? "Google girişi şu anda kullanılamıyor. Lütfen daha sonra tekrar deneyin."
            : "Google sign-in is unavailable right now. Please try again later."}
        </p>
      ) : null}

      <a
        href={`/api/auth/google?lang=${lang}`}
        className="button-primary focus-ring flex items-center justify-center gap-3 px-6 py-3 text-sm"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-background/20 text-base">
          G
        </span>
        {copy.googleSubmit}
      </a>
    </div>
  );
}
