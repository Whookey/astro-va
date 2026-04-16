import Image from "next/image";
import Link from "next/link";

export function HeroSection({ lang, copy }) {
  const highlightLinks = [
    "#zodiac-grid",
    `/${lang}/ai-horoscope`,
    `/${lang}/about`,
  ];

  return (
    <section className="w-full">
      <div className="reveal relative overflow-hidden rounded-lg border border-white/15 bg-foreground text-white shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
        <Image
          src="/images/orion-star-field.jpg"
          alt={copy.imageAlt}
          fill
          priority
          className="absolute inset-0 h-full w-full object-cover"
          sizes="(min-width: 1280px) 1184px, 100vw"
        />
        <div className="absolute inset-0 bg-black/54" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(8,10,13,0.94),rgba(16,17,21,0.72)_48%,rgba(94,234,212,0.15))]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,12,16,0.82),transparent_50%,rgba(242,200,111,0.12))]" />
        <div
          aria-hidden="true"
          className="absolute right-8 top-8 hidden h-44 w-44 opacity-70 lg:block"
        >
          <span className="absolute left-4 top-14 h-2 w-2 rounded-full bg-gold shadow-[0_0_22px_rgba(242,200,111,0.8)]" />
          <span className="absolute left-28 top-5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_18px_rgba(94,234,212,0.8)]" />
          <span className="absolute bottom-8 left-20 h-2 w-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)]" />
          <span className="absolute left-5 top-16 h-px w-32 rotate-[-20deg] bg-white/28" />
          <span className="absolute left-24 top-9 h-px w-24 rotate-[62deg] bg-white/24" />
        </div>

        <div className="relative grid gap-8 p-5 sm:p-8 lg:min-h-[560px] lg:grid-cols-[1fr_0.72fr] lg:p-10">
          <article className="flex max-w-3xl flex-col justify-center">
            <p className="eyebrow cosmic-kicker text-gold">{copy.eyebrow}</p>
            <h1 className="display-font mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/82">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href="#zodiac-grid"
                className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
                data-analytics-event="hero_choose_sign"
                data-analytics-label={copy.primaryCta}
              >
                {copy.primaryCta}
              </Link>
              <Link
                prefetch={false}
                href={`/${lang}/ai-horoscope`}
                className="button-secondary focus-ring border-white/35 bg-white/12 px-7 py-3 text-sm text-white hover:bg-white/18 sm:w-auto"
                data-analytics-event="hero_personal_reading"
                data-analytics-label={copy.secondaryCta}
              >
                {copy.secondaryCta}
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {copy.highlights.map((item, index) => (
                <Link
                  prefetch={false}
                  key={item.label}
                  href={highlightLinks[index] || `/${lang}`}
                  className="focus-ring rounded-lg border border-white/18 bg-white/10 px-4 py-3 transition hover:-translate-y-1 hover:border-gold/50 hover:bg-white/15"
                >
                  <p className="text-[11px] font-bold uppercase text-gold/90">{item.label}</p>
                  <p className="display-font mt-2 text-lg font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/74">{item.description}</p>
                </Link>
              ))}
            </div>
          </article>

          <aside className="reveal-delay-1 self-end rounded-lg border border-white/18 bg-black/28 p-5 backdrop-blur-sm">
            <p className="text-xs font-bold uppercase text-gold/90">
              {lang === "tr" ? "Hızlı rota" : "Fast path"}
            </p>
            <div className="mt-3 grid gap-2">
              {copy.trust.map((item) => (
                <p key={item} className="border-l border-accent/40 pl-3 text-sm leading-6 text-white/78">
                  {item}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
