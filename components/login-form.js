"use client";

import { useSearchParams } from "next/navigation";

const errorCopy = {
  en: {
    google_failed:
      "Google sign-in started, but the callback could not be completed. Check the redirect URI and database connection.",
    google_unavailable:
      "Google sign-in is not configured on the server. Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Netlify.",
    default:
      "Google sign-in is unavailable right now. Please try again shortly.",
  },
  tr: {
    google_failed:
      "Google girisi basladi ama callback tamamlanamadi. Redirect URI ve veritabani baglantisini kontrol et.",
    google_unavailable:
      "Google girisi sunucuda tanimli degil. Netlify'da GOOGLE_CLIENT_ID ve GOOGLE_CLIENT_SECRET degerlerini kontrol et.",
    default:
      "Google girisi su anda kullanilamiyor. Lutfen biraz sonra tekrar deneyin.",
  },
};

export function LoginForm({ lang, copy }) {
  const searchParams = useSearchParams();
  const googleError = searchParams.get("error");
  const message =
    errorCopy[lang]?.[googleError] || errorCopy[lang]?.default || errorCopy.en.default;

  return (
    <div className="grid gap-5">
      {googleError ? (
        <p className="rounded-[1rem] border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm leading-6 text-rose-100">
          {message}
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
