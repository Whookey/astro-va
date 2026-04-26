import Link from "next/link";

import { getLocalizedZodiacDetailPath, zodiacSigns } from "@/lib/zodiac";

export function HomeZodiacGrid({ lang, copy, compact = false }) {
  return (
    <section id="zodiac-grid" className={compact ? "" : "scroll-reveal mt-10 sm:mt-14"}>
      {!compact ? (
        <div className="mb-7 max-w-2xl">
          <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
          <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {copy.description}
          </p>
        </div>
      ) : null}

      <div className={`grid items-stretch gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}>
        {zodiacSigns.map((sign) => (
          <Link prefetch={false}
            key={sign.key}
            href={getLocalizedZodiacDetailPath(lang, sign.key)}
            className={`glass-panel card-hover group flex h-full flex-col justify-between p-5 ${
              compact ? "min-h-[168px]" : "min-h-[204px] sm:min-h-[216px] sm:p-6"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="display-font truncate text-xl font-semibold text-foreground transition group-hover:text-gold sm:text-2xl">
                  {sign.names[lang]}
                </p>
                <p className="mt-1 text-sm text-muted">{sign.dateRange[lang]}</p>
                <p className={`mt-3 text-sm leading-6 text-muted ${compact ? "line-clamp-2" : ""}`}>
                  {sign.profile[lang]}
                </p>
              </div>

              <div className="grid justify-items-end gap-2">
                <span className="cosmic-chip px-3 py-1 text-xs font-semibold">
                  {sign.symbol}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-lg border border-accent/25 bg-accent-soft text-2xl text-accent-strong shadow-[0_0_28px_rgba(94,234,212,0.12)] transition group-hover:scale-105 group-hover:border-gold/45 group-hover:text-gold">
                  {sign.glyph}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-lg border border-gold/25 bg-gold-soft px-3 py-1 text-xs font-semibold text-foreground/90">
                {sign.vibe?.[lang]}
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent-strong">
                {lang === "tr" ? "Hemen oku" : "Read now"}
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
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
