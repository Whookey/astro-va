import Image from "next/image";
import Link from "next/link";

export function HeroSection({ lang, copy }) {
  const highlightLinks = [
    `/${lang}/horoscopes`,
    `/${lang}/login?mode=register`,
    `/${lang}/about`,
  ];

  return (
    <section className="w-full">
      <div className="reveal relative overflow-hidden rounded-lg border border-line bg-foreground text-white shadow-[0_18px_48px_rgba(32,52,49,0.16)]">
        <Image
          src="/images/orion-star-field.jpg"
          alt={copy.imageAlt}
          fill
          priority
          className="absolute inset-0 h-full w-full object-cover"
          sizes="(min-width: 1280px) 1184px, 100vw"
        />
        <div className="absolute inset-0 bg-black/42" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/56 to-black/22" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent" />

        <div className="relative grid gap-8 p-5 sm:p-8 lg:min-h-[520px] lg:grid-cols-[1fr_0.78fr] lg:p-10">
          <article className="flex max-w-3xl flex-col justify-center">
            <p className="eyebrow text-white/72">{copy.eyebrow}</p>
            <h1 className="display-font mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/82">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href={`/${lang}/horoscopes`}
                className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
                data-analytics-event="hero_choose_sign"
                data-analytics-label={copy.primaryCta}
              >
                {copy.primaryCta}
              </Link>
              <Link
                prefetch={false}
                href={`/${lang}/login?mode=register`}
                className="button-secondary focus-ring border-white/35 bg-white/12 px-7 py-3 text-sm text-white hover:bg-white/18 sm:w-auto"
                data-analytics-event="hero_personal_reading"
                data-analytics-label={copy.secondaryCta}
              >
                {copy.secondaryCta}
              </Link>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {copy.highlights.map((item, index) => (
                <Link
                  prefetch={false}
                  key={item.label}
                  href={highlightLinks[index] || `/${lang}`}
                  className="focus-ring rounded-lg border border-white/18 bg-white/12 px-4 py-3 transition hover:border-white/36 hover:bg-white/18"
                >
                  <p className="text-[11px] font-bold uppercase text-white/72">{item.label}</p>
                  <p className="display-font mt-2 text-lg font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/74">{item.description}</p>
                </Link>
              ))}
            </div>
          </article>

          <aside className="reveal-delay-1 self-end rounded-lg border border-white/18 bg-black/18 p-5 backdrop-blur-sm">
            <p className="text-xs font-bold uppercase text-white/72">
              {lang === "tr" ? "Güven notu" : "Trust note"}
            </p>
            <div className="mt-3 grid gap-2">
              {copy.trust.map((item) => (
                <p key={item} className="text-sm leading-6 text-white/78">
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
