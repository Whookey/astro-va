import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HoroscopeDisplay } from "@/components/horoscope-display";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDisplayDate } from "@/lib/date";
import { editorialLastUpdated, getDailyReadingContent } from "@/lib/editorial";
import { getTodaysHoroscope } from "@/lib/horoscopes";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedDailyHubPath, getLocalizedZodiacDetailPath, getLocalizedZodiacHubPath, getZodiacByKey, getZodiacBySlug, getZodiacRouteStaticParams, zodiacSigns } from "@/lib/zodiac";

export const zodiacDetailDynamicParams = false;
export const zodiacDetailRevalidate = 21600;

export function getZodiacDetailStaticParams() {
  return getZodiacRouteStaticParams();
}

export function buildZodiacDetailMetadata(lang, signSlug) {
  const zodiac = getZodiacBySlug(lang, signSlug);

  if (!zodiac) {
    return {};
  }

  const title =
    lang === "tr"
      ? `${zodiac.names.tr} günlük burç yorumu | Astrova`
      : `${zodiac.names.en} daily horoscope | Astrova`;
  const description =
    lang === "tr"
      ? `${zodiac.names.tr} için bugünün aşk, kariyer, para ve iyi oluş yorumunu; burç profili ve uyum notlarıyla birlikte oku.`
      : `Read today's love, career, money, and wellbeing horoscope for ${zodiac.names.en}, along with sign profile and compatibility notes.`;

  return buildLocaleMetadata({
    locale: lang,
    title,
    description,
    pathname: `${getLocalizedZodiacHubPath(lang).replace(`/${lang}`, "")}/${zodiac.routeSlugs[lang]}`,
    localizedPathnames: {
      en: `/zodiac/${zodiac.routeSlugs.en}`,
      tr: `/burclar/${zodiac.routeSlugs.tr}`,
    },
  });
}

function getRelatedSigns(currentKey) {
  const currentIndex = zodiacSigns.findIndex((sign) => sign.key === currentKey);

  if (currentIndex < 0) {
    return zodiacSigns.slice(0, 3).map((sign) => getZodiacByKey(sign.key));
  }

  return [
    zodiacSigns[(currentIndex + 1) % zodiacSigns.length],
    zodiacSigns[(currentIndex + 2) % zodiacSigns.length],
    zodiacSigns[(currentIndex + 6) % zodiacSigns.length],
  ].map((sign) => getZodiacByKey(sign.key));
}

export async function ZodiacDetailPage({ lang, signSlug }) {
  const zodiac = getZodiacBySlug(lang, signSlug);

  if (!zodiac) {
    return null;
  }

  const copy = getDictionary(lang);
  const horoscope = await getTodaysHoroscope({ zodiac: zodiac.key, language: lang });
  const dailyContent = getDailyReadingContent(zodiac, lang);
  const pageUrl = `${getBaseUrl()}${getLocalizedZodiacDetailPath(lang, zodiac.key)}`;
  const pageTitle =
    lang === "tr"
      ? `${zodiac.names.tr} günlük burç yorumu`
      : `${zodiac.names.en} daily horoscope`;
  const pageDescription =
    lang === "tr"
      ? `${zodiac.names.tr} için bugünün yorumu, burç profili ve uyum bağlamı.`
      : `Today's reading, sign profile, and compatibility context for ${zodiac.names.en}.`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            {
              name: lang === "tr" ? "Burçlar" : "Zodiac signs",
              url: `${getBaseUrl()}${getLocalizedZodiacHubPath(lang)}`,
            },
            { name: pageTitle, url: pageUrl },
          ]),
          buildArticleJsonLd({
            locale: lang,
            title: pageTitle,
            description: pageDescription,
            url: pageUrl,
            datePublished: horoscope?.createdAt || new Date(),
            dateModified: horoscope?.updatedAt || new Date(),
          }),
          buildWebPageJsonLd({
            locale: lang,
            title: pageTitle,
            description: pageDescription,
            url: pageUrl,
          }),
          buildFaqJsonLd(dailyContent.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="glass-panel p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
                  {copy.horoscope.todayLabel}
                </span>
                <span className="text-sm text-muted">{formatDisplayDate(new Date(), lang)}</span>
              </div>
              <h1 className="display-font mt-5 text-4xl font-semibold text-foreground sm:text-5xl">
                {pageTitle}
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted">
                {zodiac.dateRange[lang]} / {zodiac.element[lang]} / {zodiac.rulingPlanet[lang]}
              </p>
              <p className="mt-2 text-xs leading-6 text-muted">
                {dailyContent.lastUpdatedLabel}: {formatDisplayDate(new Date(editorialLastUpdated), lang)}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{zodiac.profile[lang]}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  prefetch={false}
                  href={getLocalizedDailyHubPath(lang)}
                  className="button-primary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Diğer günlük yorumlar" : "More daily readings"}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "compatibility")}
                  className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Uyuma geç" : "Open compatibility"}
                </Link>
              </div>
            </article>

            <article className="glass-panel p-6 sm:p-8">
              <p className="eyebrow cosmic-kicker">{copy.horoscope.dailyFocusHeading}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
                {dailyContent.useTitle}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">{dailyContent.useBody}</p>
              <div className="mt-5 grid gap-3">
                <div className="cosmic-card px-4 py-3">
                  <h3 className="text-sm font-bold text-foreground">
                    {lang === "tr" ? "Bugünün pratik adımı" : "Today's practical action"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{dailyContent.practicalAction}</p>
                </div>
                <div className="cosmic-card px-4 py-3">
                  <h3 className="text-sm font-bold text-foreground">
                    {lang === "tr" ? "Bugün kaçın" : "What to avoid"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{dailyContent.avoid}</p>
                </div>
              </div>
            </article>
          </section>

          <div className="mt-8">
            <HoroscopeDisplay
              copy={copy.horoscope}
              horoscope={horoscope}
              fallbackTitle={copy.horoscope.fallbackTitle}
              fallbackDescription={copy.horoscope.fallbackDescription}
            />
          </div>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <p className="eyebrow cosmic-kicker">{copy.horoscope.profileHeading}</p>
            <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
              {lang === "tr"
                ? `${zodiac.names.tr} burcunun temel yapısı`
                : `The core shape of ${zodiac.names.en}`}
            </h2>
            <div className="meta-grid mt-6">
              <div className="meta-item cosmic-card">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Element" : "Element"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.element[lang]}</p>
              </div>
              <div className="meta-item cosmic-card">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Nitelik" : "Modality"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.modality[lang]}</p>
              </div>
              <div className="meta-item cosmic-card">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Yönetici gezegen" : "Ruling planet"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.rulingPlanet[lang]}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <article className="meta-item cosmic-card">
                <h3 className="display-font text-xl font-semibold text-foreground">
                  {copy.horoscope.strengthsHeading}
                </h3>
                <ul className="mt-3 grid list-disc gap-2 pl-5 text-sm leading-6 text-muted">
                  {zodiac.strengths[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="meta-item cosmic-card">
                <h3 className="display-font text-xl font-semibold text-foreground">
                  {copy.horoscope.growthHeading}
                </h3>
                <ul className="mt-3 grid list-disc gap-2 pl-5 text-sm leading-6 text-muted">
                  {zodiac.growthEdges[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="meta-item cosmic-card">
                <h3 className="display-font text-xl font-semibold text-foreground">
                  {copy.horoscope.compatibilityHeading}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{zodiac.compatibility[lang]}</p>
              </article>
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="glass-panel p-6 sm:p-8">
              <p className="eyebrow cosmic-kicker">{copy.horoscope.compatibilityHeading}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
                {lang === "tr" ? "Bugünün ilişki notu" : "Today's relationship note"}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">{dailyContent.compatibility}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "compatibility")}
                  className="button-primary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Uyum sayfasını aç" : "Open compatibility"}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "earlyAccess")}
                  className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Astrova'ya katıl" : "Join Astrova"}
                </Link>
              </div>
            </article>

            <article className="glass-panel p-6 sm:p-8">
              <h2 className="display-font text-3xl font-semibold text-foreground">
                {copy.horoscope.relatedHeading}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {getRelatedSigns(zodiac.key).map((sign) => (
                  <Link
                    prefetch={false}
                    key={sign.key}
                    href={getLocalizedZodiacDetailPath(lang, sign.key)}
                    className="focus-ring cosmic-chip inline-flex min-h-11 items-center px-4 py-2 text-sm font-semibold transition hover:border-gold/60"
                  >
                    {sign.names[lang]}
                  </Link>
                ))}
              </div>
            </article>
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-3xl font-semibold text-foreground">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {dailyContent.faq.map((item) => (
                <details key={item.question} className="cosmic-card px-4 py-3">
                  <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-foreground">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
