import Link from "next/link";

export function HeroSection({ lang, copy }) {
  const words = copy.title.split(" ").filter(Boolean);
  const hasAccentSplit = words.length >= 7;
  const start = hasAccentSplit ? words.slice(0, 3).join(" ") : copy.title;
  const accent = hasAccentSplit ? words.slice(3, 5).join(" ") : "";
  const end = hasAccentSplit ? words.slice(5).join(" ") : "";

  return (
    <section className="grid gap-4 lg:grid-cols-[1.3fr_0.92fr]">
      <div className="glass-panel card-hover relative overflow-hidden rounded-[2.25rem] p-7 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-36 w-36 rounded-full bg-gold-soft blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_top_left,black,transparent_55%)]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.75),transparent_45%)]" />
        </div>

        <div className="relative z-10">
          <p className="fade-up text-sm font-semibold uppercase tracking-[0.28em] text-accent" data-delay="1">
            {copy.eyebrow}
          </p>
          <h1
            className="fade-up display-font mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            data-delay="2"
          >
            {start}
            {hasAccentSplit ? (
              <>
                {" "}
                <span className="serif-accent text-accent-strong">{accent}</span>{" "}
                {end}
              </>
            ) : null}
          </h1>
          <p className="fade-up mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg" data-delay="3">
            {copy.description}
          </p>

          <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row" data-delay="4">
            <Link
              href="#zodiac-grid"
              className="button-primary focus-ring px-7 py-3 text-sm"
            >
              {copy.primaryCta}
            </Link>
            <Link
              href={`/${lang}/ai-horoscope`}
              className="button-secondary focus-ring px-7 py-3 text-sm"
            >
              {copy.secondaryCta}
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {copy.highlights.map((item, index) => (
          <article
            key={item.label}
            className="glass-panel card-hover fade-up rounded-[1.75rem] p-6 sm:p-7"
            data-delay={String(Math.min(index + 1, 4))}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              {item.label}
            </p>
            <p className="display-font mt-3 text-2xl font-semibold text-foreground">
              {item.value}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
