import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { getLocalizedZodiacPath, zodiacSigns } from "@/lib/zodiac";

export function HomeZodiacGrid({ lang, copy }) {
  return (
    <section id="zodiac-grid" className="mt-10 sm:mt-14">
      <Reveal className="mb-7 max-w-2xl" rootMargin="0px 0px -12% 0px">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          {copy.eyebrow}
        </p>
        <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          {copy.description}
        </p>
      </Reveal>

      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {zodiacSigns.map((sign, index) => (
          <Reveal
            key={sign.key}
            className="h-full w-full"
            delay={(index % 4) * 70}
            from={index % 2 === 0 ? "up" : "right"}
            rootMargin="0px 0px -6% 0px"
          >
            <Link
              href={getLocalizedZodiacPath(lang, sign.key)}
              className="glass-panel card-hover group relative block h-full overflow-hidden rounded-[2rem] p-6"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-soft blur-2xl" />
              <div className="pointer-events-none absolute -bottom-12 left-8 h-32 w-32 rounded-full bg-gold-soft blur-3xl" />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="display-font truncate text-2xl font-semibold text-foreground">
                    {sign.names[lang]}
                  </p>
                  <p className="mt-1 text-sm text-muted">{sign.dateRange[lang]}</p>
                </div>

                <div className="grid justify-items-end gap-2">
                  <span className="rounded-full bg-surface-strong px-3 py-1 text-xs font-semibold text-muted shadow-[0_1px_0_rgba(255,255,255,0.7)_inset]">
                    {sign.symbol}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-[1.2rem] border border-line bg-surface-strong text-2xl text-foreground shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]">
                    {sign.glyph}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-foreground/80">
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
