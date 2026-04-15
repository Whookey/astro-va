import Image from "next/image";
import Link from "next/link";

export function HeroSection({ lang, copy }) {
  const highlightLinks = [
    `/${lang}/horoscopes`,
    `/${lang}/login?mode=register`,
    `/${lang}/login`,
  ];

  return (
    <section className="w-full">
      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.78fr] lg:items-stretch">
        <article className="glass-panel reveal flex min-h-full flex-col justify-between p-5 sm:p-7 lg:p-9">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="display-font mt-4 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link prefetch={false}
                href={`/${lang}/horoscopes`}
                className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
                data-analytics-event="hero_choose_sign"
                data-analytics-label={copy.primaryCta}
              >
                {copy.primaryCta}
              </Link>
              <Link prefetch={false}
                href={`/${lang}/login?mode=register`}
                className="button-secondary focus-ring px-7 py-3 text-sm sm:w-auto"
                data-analytics-event="hero_personal_reading"
                data-analytics-label={copy.secondaryCta}
              >
                {copy.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {copy.highlights.map((item, index) => (
              <Link prefetch={false}
                key={item.label}
                href={highlightLinks[index] || `/${lang}`}
                className="focus-ring rounded-lg border border-line bg-surface-strong px-4 py-3 transition hover:border-accent/40 hover:bg-surface"
              >
                <p className="eyebrow text-[11px]">{item.label}</p>
                <p className="display-font mt-2 text-lg font-semibold text-foreground">
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted">{item.description}</p>
              </Link>
            ))}
          </div>
        </article>

        <aside className="glass-panel reveal reveal-delay-1 overflow-hidden">
          <Image
            src="/images/orion-star-field.jpg"
            alt={copy.imageAlt}
            width={728}
            height={911}
            priority
            className="h-56 w-full object-cover sm:h-72 lg:h-[330px]"
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
          <div className="grid gap-2 border-t border-line bg-background/45 p-5">
            {copy.trust.map((item) => (
              <p key={item} className="text-sm leading-6 text-muted">
                {item}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
