import Link from "next/link";

export function HeroSection({ lang, copy }) {
  const highlightLinks = [
    `/${lang}/horoscopes`,
    `/${lang}/ai-horoscope`,
    `/${lang}/horoscopes`,
  ];

  return (
    <section className="w-full">
      <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-36 w-36 rounded-full bg-gold-soft blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_top_left,black,transparent_55%)]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.75),transparent_45%)]" />
        </div>

        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
            {copy.eyebrow}
          </p>
          <h1
            className="display-font mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl"
          >
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-lg sm:leading-8">
            {copy.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${lang}/horoscopes`}
              className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
            >
              {copy.primaryCta}
            </Link>
            <Link
              href={`/${lang}/ai-horoscope`}
              className="button-secondary focus-ring px-7 py-3 text-sm sm:w-auto"
            >
              {copy.secondaryCta}
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {copy.highlights.map((item, index) => (
              <Link
                key={item.label}
                href={highlightLinks[index] || `/${lang}`}
                className="focus-ring group rounded-[1rem] border border-line bg-surface-strong px-4 py-3 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {item.label}
                </p>
                <p className="display-font mt-2 text-lg font-semibold text-foreground transition group-hover:text-accent">
                  {item.value}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
