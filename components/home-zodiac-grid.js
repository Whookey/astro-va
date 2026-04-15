import Link from "next/link";

import { getLocalizedZodiacPath, zodiacSigns } from "@/lib/zodiac";

export function HomeZodiacGrid({ lang, copy }) {
  return (
    <section id="zodiac-grid" className="scroll-reveal mt-10 sm:mt-14">
      <div className="mb-7 max-w-2xl">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          {copy.description}
        </p>
      </div>

      <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {zodiacSigns.map((sign) => (
          <Link prefetch={false}
            key={sign.key}
            href={getLocalizedZodiacPath(lang, sign.key)}
            className="glass-panel card-hover group flex h-full min-h-[204px] flex-col justify-between p-5 sm:min-h-[216px] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="display-font truncate text-xl font-semibold text-foreground sm:text-2xl">
                  {sign.names[lang]}
                </p>
                <p className="mt-1 text-sm text-muted">{sign.dateRange[lang]}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{sign.profile[lang]}</p>
              </div>

              <div className="grid justify-items-end gap-2">
                <span className="rounded-lg bg-surface-strong px-3 py-1 text-xs font-semibold text-muted">
                  {sign.symbol}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-lg border border-line bg-surface-strong text-2xl text-foreground">
                  {sign.glyph}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-lg bg-gold-soft px-3 py-1 text-xs font-semibold text-foreground/80">
                {sign.vibe?.[lang]}
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
                {lang === "tr" ? "Hemen oku" : "Read now"}
                <span aria-hidden="true" className="text-muted">
                  {"->"}
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
