import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { SignMemory } from "@/components/sign-memory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { editorialLastUpdated, getHoroscopeHubContent } from "@/lib/editorial";
import { formatDisplayDate } from "@/lib/date";
import { getDictionary } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedZodiacPath, getZodiacByKey } from "@/lib/zodiac";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.horoscopes.meta.title,
    description: copy.horoscopes.meta.description,
    pathname: "/horoscopes",
  });
}

export default async function HoroscopesPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const hubContent = getHoroscopeHubContent(lang);
  const pageUrl = `${getBaseUrl()}/${lang}/horoscopes`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: copy.horoscopes.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: copy.horoscopes.meta.title,
            description: copy.horoscopes.meta.description,
            url: pageUrl,
          }),
          buildFaqJsonLd(hubContent.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="glass-panel reveal p-5 sm:p-8 lg:p-10">
            <div>
              <p className="eyebrow">{copy.horoscopes.eyebrow}</p>
              <h1 className="display-font mt-4 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
                {copy.horoscopes.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.horoscopes.description}
              </p>
              <p className="mt-3 text-xs leading-6 text-muted">
                {hubContent.lastUpdatedLabel}: {formatDisplayDate(new Date(editorialLastUpdated), lang)}
              </p>
              <Link prefetch={false}
                href={`/${lang}/ai-horoscope`}
                className="button-secondary focus-ring mt-6 inline-flex px-6 py-3 text-sm sm:w-auto"
                data-analytics-event="horoscopes_personal_reading"
                data-analytics-label={lang}
              >
                {copy.horoscopes.aiCta}
              </Link>
            </div>
          </section>

          <div className="mt-5">
            <SignMemory lang={lang} />
          </div>

          <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <p className="eyebrow">{lang === "tr" ? "Okuma rehberi" : "Reading guide"}</p>
            <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {hubContent.introTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {hubContent.intro}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {hubContent.sections.map((section) => (
                <article key={section.title} className="meta-item">
                  <h3 className="display-font text-lg font-semibold text-foreground">
                    {section.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{section.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 md:grid-cols-2">
            {hubContent.elementClusters.map(([title, description, signKeys]) => (
              <article key={title} className="glass-panel p-5 sm:p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {signKeys.map((key) => {
                    const sign = getZodiacByKey(key);

                    return sign ? (
                      <Link
                        prefetch={false}
                        key={key}
                        href={getLocalizedZodiacPath(lang, key)}
                        className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-line bg-surface-strong px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-surface"
                      >
                        {sign.names[lang]}
                      </Link>
                    ) : null;
                  })}
                </div>
              </article>
            ))}
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {hubContent.faq.map((item) => (
                <details
                  key={item.question}
                  className="rounded-lg border border-line bg-surface-strong px-4 py-3"
                >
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
