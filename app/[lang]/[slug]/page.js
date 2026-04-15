import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { HoroscopeDisplay } from "@/components/horoscope-display";
import { JsonLd } from "@/components/json-ld";
import { PremiumLockedCard } from "@/components/premium-locked-card";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDisplayDate } from "@/lib/date";
import { getTodaysHoroscope } from "@/lib/horoscopes";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildLocaleMetadata,
  getBaseUrl,
} from "@/lib/seo";
import {
  getLocalizedZodiacPath,
  getZodiacByKey,
  getZodiacBySlug,
  getZodiacStaticParams,
} from "@/lib/zodiac";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getZodiacStaticParams();
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;

  if (!isSupportedLocale(lang)) {
    return {};
  }

  const zodiac = getZodiacBySlug(lang, slug);

  if (!zodiac) {
    return {};
  }

  const title =
    lang === "tr"
      ? `${zodiac.names.tr} Günlük Burç Yorumu | Astro-va`
      : `${zodiac.names.en} Daily Horoscope | Astro-va`;

  const description =
    lang === "tr"
      ? `${zodiac.names.tr} burcu için bugünün aşk, kariyer, para ve sürpriz yorumlarını keşfet.`
      : `Read today's love, career, money, and surprise horoscope for ${zodiac.names.en}.`;

  return buildLocaleMetadata({
    locale: lang,
    title,
    description,
    pathname: `/${slug}`,
    localizedPathnames: {
      en: `/${zodiac.slugs.en}`,
      tr: `/${zodiac.slugs.tr}`,
    },
  });
}

export default async function HoroscopePage({ params }) {
  const { lang, slug } = await params;

  if (!isSupportedLocale(lang)) {
    notFound();
  }

  const zodiac = getZodiacBySlug(lang, slug);

  if (!zodiac) {
    notFound();
  }

  const copy = getDictionary(lang);
  const horoscope = await getTodaysHoroscope({
    zodiac: zodiac.key,
    language: lang,
  });
  const displayDate = formatDisplayDate(new Date(), lang);
  const pageUrl = `${getBaseUrl()}/${lang}/${slug}`;
  const pageTitle =
    lang === "tr"
      ? `${zodiac.names.tr} Günlük Burç Yorumu`
      : `${zodiac.names.en} Daily Horoscope`;
  const pageDescription =
    lang === "tr"
      ? `${zodiac.names.tr} burcu için bugünün aşk, kariyer, para ve sürpriz yorumları.`
      : `Today's love, career, money, and surprise horoscope for ${zodiac.names.en}.`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            {
              name: lang === "tr" ? "Ana sayfa" : "Home",
              url: `${getBaseUrl()}/${lang}`,
            },
            {
              name: pageTitle,
              url: pageUrl,
            },
          ]),
          buildArticleJsonLd({
            locale: lang,
            title: pageTitle,
            description: pageDescription,
            url: pageUrl,
            datePublished: horoscope?.createdAt || new Date(),
            dateModified: horoscope?.updatedAt || new Date(),
          }),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.18fr_0.82fr]">
            <Reveal from="left" delay={0}>
              <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
                <div className="pointer-events-none float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent-strong">
                      {copy.horoscope.todayLabel}
                    </span>
                    <span className="text-sm text-muted">{displayDate}</span>
                  </div>
                  <h1 className="display-font mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                    {zodiac.names[lang]}
                  </h1>
                  <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                    {zodiac.dateRange[lang]}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/${lang}/ai-horoscope`}
                      className="button-primary focus-ring px-6 py-3 text-sm"
                    >
                      {lang === "tr" ? "AI yorumunu al" : "Get AI reading"}
                    </Link>
                    <Link
                      href={`/${lang}`}
                      className="button-secondary focus-ring px-6 py-3 text-sm"
                    >
                      {copy.horoscope.backToHome}
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal from="right" delay={140}>
              <PremiumLockedCard lang={lang} copy={copy.horoscope} />
            </Reveal>
          </section>

          <Reveal delay={140}>
            <div className="mt-8">
              <HoroscopeDisplay
                copy={copy.horoscope}
                horoscope={horoscope}
                fallbackTitle={copy.horoscope.fallbackTitle}
                fallbackDescription={copy.horoscope.fallbackDescription}
              />
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal from="left" delay={120}>
              <AdSlot copy={copy.ads} />
            </Reveal>
            <Reveal from="right" delay={140}>
              <article className="glass-panel card-hover rounded-[2rem] p-6 sm:p-8">
                <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                  {lang === "tr" ? "Diğer burçlara da bak" : "Explore more zodiac pages"}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["aries", "leo", "scorpio", "aquarius"].map((key) => (
                    <Link
                      key={key}
                      href={getLocalizedZodiacPath(lang, key)}
                      className="focus-ring rounded-full border border-line bg-surface-strong px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface"
                    >
                      {getZodiacByKey(key)?.names[lang]}
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
