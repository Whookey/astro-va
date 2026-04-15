import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { EmailSignup } from "@/components/email-signup";
import { HoroscopeDisplay } from "@/components/horoscope-display";
import { JsonLd } from "@/components/json-ld";
import { PremiumLockedCard } from "@/components/premium-locked-card";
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
  getZodiacBySlug,
  getZodiacStaticParams,
  zodiacSigns,
} from "@/lib/zodiac";

export const dynamicParams = false;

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
      ? `${zodiac.names.tr} burcu için bugünün aşk, kariyer, para, iyi oluş ve şans yorumunu; element ve uyum notlarıyla oku.`
      : `Read today's love, career, money, wellness, and luck horoscope for ${zodiac.names.en}, with element and compatibility notes.`;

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

function ProfileList({ title, items }) {
  return (
    <div className="meta-item">
      <h3 className="display-font text-lg font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function getRelatedSigns(currentKey) {
  const currentIndex = zodiacSigns.findIndex((sign) => sign.key === currentKey);

  if (currentIndex < 0) {
    return zodiacSigns.slice(0, 3);
  }

  const previous = zodiacSigns[(currentIndex - 1 + zodiacSigns.length) % zodiacSigns.length];
  const next = zodiacSigns[(currentIndex + 1) % zodiacSigns.length];
  const sameElement = zodiacSigns.find(
    (sign) =>
      sign.key !== currentKey &&
      sign.key !== previous.key &&
      sign.key !== next.key &&
      sign.element.en === zodiacSigns[currentIndex].element.en,
  );

  return [previous, next, sameElement].filter(Boolean);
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
      ? `${zodiac.names.tr} burcu için bugünün aşk, kariyer, para, iyi oluş ve şans yorumları.`
      : `Today's love, career, money, wellness, and luck horoscope for ${zodiac.names.en}.`;
  const relatedSigns = getRelatedSigns(zodiac.key);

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
              name: lang === "tr" ? "Burçlar" : "Horoscopes",
              url: `${getBaseUrl()}/${lang}/horoscopes`,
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
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.18fr_0.82fr]">
            <article className="glass-panel reveal card-hover p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-accent-soft px-3 py-1 text-xs font-semibold uppercase text-accent-strong">
                  {copy.horoscope.todayLabel}
                </span>
                <span className="text-sm text-muted">{displayDate}</span>
              </div>
              <h1 className="display-font mt-5 text-4xl font-semibold text-foreground sm:text-5xl">
                {pageTitle}
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                {zodiac.dateRange[lang]} · {zodiac.element[lang]} · {zodiac.rulingPlanet[lang]}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
                {zodiac.profile[lang]}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link prefetch={false}
                  href={`/${lang}/ai-horoscope`}
                  className="button-primary focus-ring px-6 py-3 text-sm"
                  data-analytics-event="daily_personal_reading"
                  data-analytics-label={zodiac.key}
                >
                  {lang === "tr" ? "Kişisel yorum oluştur" : "Create personal reading"}
                </Link>
                <Link prefetch={false}
                  href={`/${lang}/horoscopes`}
                  className="button-secondary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Tüm burçlar" : "All signs"}
                </Link>
              </div>
            </article>

            <PremiumLockedCard lang={lang} copy={copy.horoscope} />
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
            <p className="eyebrow">{copy.horoscope.profileHeading}</p>
            <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr"
                ? `${zodiac.names.tr} burcunu daha yakından oku`
                : `Understand ${zodiac.names.en} more deeply`}
            </h2>
            <div className="meta-grid mt-6">
              <div className="meta-item">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Element" : "Element"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.element[lang]}</p>
              </div>
              <div className="meta-item">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Nitelik" : "Modality"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.modality[lang]}</p>
              </div>
              <div className="meta-item">
                <p className="text-xs font-semibold uppercase text-muted">
                  {lang === "tr" ? "Yönetici gezegen" : "Ruling planet"}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{zodiac.rulingPlanet[lang]}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <ProfileList title={copy.horoscope.strengthsHeading} items={zodiac.strengths[lang]} />
              <ProfileList title={copy.horoscope.growthHeading} items={zodiac.growthEdges[lang]} />
              <div className="meta-item">
                <h3 className="display-font text-lg font-semibold text-foreground">
                  {copy.horoscope.compatibilityHeading}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{zodiac.compatibility[lang]}</p>
              </div>
            </div>
          </section>

          <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <AdSlot copy={copy.ads} placement={`${zodiac.key}-daily-inline`} />
            <article className="glass-panel card-hover p-6 sm:p-8">
              <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                {copy.horoscope.relatedHeading}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {relatedSigns.map((sign) => (
                    <Link prefetch={false}
                      key={sign.key}
                      href={getLocalizedZodiacPath(lang, sign.key)}
                      className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-line bg-surface-strong px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface"
                    >
                      {sign.names[lang]}
                    </Link>
                  ))}
              </div>
            </article>
          </div>

          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
