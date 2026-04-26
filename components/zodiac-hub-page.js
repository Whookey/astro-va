import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDisplayDate } from "@/lib/date";
import { editorialLastUpdated, getHoroscopeHubContent } from "@/lib/editorial";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedDailyHubPath, getLocalizedZodiacHubPath, getZodiacByKey } from "@/lib/zodiac";

export function buildHubMetadata(lang, mode) {
  const pathname = mode === "daily" ? getLocalizedRoute(lang, "dailyHub") : getLocalizedRoute(lang, "zodiacHub");
  const title =
    lang === "tr"
      ? mode === "daily"
        ? "Günlük Burç Yorumları | Astrova"
        : "Burçlar Merkezi | Astrova"
      : mode === "daily"
        ? "Daily Horoscope Hub | Astrova"
        : "Zodiac Signs Hub | Astrova";
  const description =
    lang === "tr"
      ? mode === "daily"
        ? "Bugünkü günlük burç yorumlarını, burç detaylarını ve Astrova uygulama deneyimine giden yolu keşfet."
        : "Tüm burçları, burç profillerini ve Astrova içindeki burç kimliğini tek merkezde keşfet."
      : mode === "daily"
        ? "Read today's daily horoscope pages, explore sign details, and move into the Astrova app journey."
        : "Explore all zodiac signs, sign profiles, and Astrova's zodiac identity system in one hub.";

  return buildLocaleMetadata({
    locale: lang,
    title,
    description,
    pathname: pathname.replace(`/${lang}`, ""),
    localizedPathnames: {
      en: mode === "daily" ? "/daily-horoscope" : "/zodiac",
      tr: mode === "daily" ? "/gunluk-burc-yorumlari" : "/burclar",
    },
  });
}

export function ZodiacHubPage({ lang, mode }) {
  const copy = getDictionary(lang);
  const hubContent = getHoroscopeHubContent(lang);
  const isDaily = mode === "daily";
  const pagePath = isDaily ? getLocalizedRoute(lang, "dailyHub") : getLocalizedRoute(lang, "zodiacHub");
  const pageTitle =
    lang === "tr"
      ? isDaily
        ? "Bugünün günlük burç yorumları"
        : "Burçlar merkezi"
      : isDaily
        ? "Today's daily horoscope hub"
        : "Zodiac signs hub";
  const pageDescription =
    lang === "tr"
      ? isDaily
        ? "Bugünkü yorumu hızlıca oku, sonra burç detaylarına ve Astrova uygulama deneyimine ilerle."
        : "Burç profillerini, günlük ritmi ve Astrova içindeki burç kimliğini tek yerden keşfet."
      : isDaily
        ? "Read today's horoscope quickly, then move into sign details and the Astrova app experience."
        : "Explore sign profiles, daily rhythm, and Astrova's zodiac identity in one place.";
  const elementClusters = hubContent.elementClusters.map(([title, description, signKeys]) => ({
    title,
    description,
    signs: signKeys.map((key) => getZodiacByKey(key)).filter(Boolean),
  }));

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: pageTitle, url: `${getBaseUrl()}${pagePath}` },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: pageTitle,
            description: pageDescription,
            url: `${getBaseUrl()}${pagePath}`,
          }),
          buildFaqJsonLd(hubContent.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="glass-panel p-6 sm:p-8 lg:p-10">
            <p className="eyebrow cosmic-kicker">
              {isDaily
                ? lang === "tr"
                  ? "Günlük burçlar"
                  : "Daily horoscope"
                : lang === "tr"
                  ? "Burçlar"
                  : "Zodiac signs"}
            </p>
            <h1 className="display-font mt-4 max-w-4xl text-4xl font-semibold text-foreground sm:text-5xl">
              {pageTitle}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {pageDescription}
            </p>
            <p className="mt-3 text-xs leading-6 text-muted">
              {hubContent.lastUpdatedLabel}: {formatDisplayDate(new Date(editorialLastUpdated), lang)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href={isDaily ? getLocalizedZodiacHubPath(lang) : getLocalizedDailyHubPath(lang)}
                className="button-primary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                {isDaily
                  ? lang === "tr"
                    ? "Tüm Burçları Gör"
                    : "Browse all signs"
                  : lang === "tr"
                    ? "Bugünkü Yorumları Oku"
                    : "Read today's horoscope"}
              </Link>
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "compatibility")}
                className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                {lang === "tr" ? "Uyum Sayfasına Git" : "Open compatibility"}
              </Link>
            </div>
          </section>

          <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-3xl font-semibold text-foreground">
              {hubContent.introTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {hubContent.intro}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {hubContent.sections.map((section) => (
                <article key={section.title} className="meta-item cosmic-card">
                  <h3 className="display-font text-xl font-semibold text-foreground">{section.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{section.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 lg:grid-cols-2">
            {elementClusters.map((cluster) => (
              <article key={cluster.title} className="glass-panel p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">{cluster.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{cluster.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cluster.signs.map((sign) => (
                    <Link
                      prefetch={false}
                      key={sign.key}
                      href={`${getLocalizedZodiacHubPath(lang)}/${sign.routeSlugs[lang]}`}
                      className="focus-ring cosmic-chip inline-flex min-h-11 items-center px-4 py-2 text-sm font-semibold transition hover:border-gold/60"
                    >
                      {sign.names[lang]}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-3xl font-semibold text-foreground">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {hubContent.faq.map((item) => (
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
