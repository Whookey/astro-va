import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { GuideLinks } from "@/components/guide-links";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDisplayDate } from "@/lib/date";
import { editorialLastUpdated, getDeepGuideContent } from "@/lib/editorial";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedStaticPath, localizedStaticRoutes } from "@/lib/routes";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedZodiacPath, zodiacSigns } from "@/lib/zodiac";

export function generateDeepGuideMetadata(lang) {
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.premium.meta.title,
    description: copy.premium.meta.description,
    pathname: getLocalizedStaticPath(lang, "deepGuide"),
    localizedPathnames: localizedStaticRoutes.deepGuide,
  });
}

function GuideBlock({ title, children }) {
  return (
    <section className="glass-panel p-5 sm:p-6">
      <h2 className="display-font text-2xl font-semibold text-foreground">
        {title}
      </h2>
      <div className="mt-4 text-sm leading-7 text-muted sm:text-base">{children}</div>
    </section>
  );
}

export function DeepGuidePage({ lang }) {
  const copy = getDictionary(lang);
  const guide = getDeepGuideContent(lang);
  const pathname = getLocalizedStaticPath(lang, "deepGuide");
  const pageUrl = `${getBaseUrl()}/${lang}${pathname}`;
  const lastUpdated = formatDisplayDate(new Date(editorialLastUpdated), lang);

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: copy.premium.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: copy.premium.meta.title,
            description: copy.premium.meta.description,
            url: pageUrl,
          }),
          buildArticleJsonLd({
            locale: lang,
            title: copy.premium.meta.title,
            description: copy.premium.meta.description,
            url: pageUrl,
            datePublished: editorialLastUpdated,
            dateModified: editorialLastUpdated,
          }),
          buildFaqJsonLd(guide.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <article className="glass-panel reveal card-hover p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">{copy.premium.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {copy.premium.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.premium.description}
              </p>
              <p className="mt-3 text-xs leading-6 text-muted">
                {guide.lastUpdatedLabel}: {lastUpdated}
              </p>
              <div className="mt-6 grid gap-3">
                {copy.premium.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm text-foreground"
                  >
                    {bullet}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  prefetch={false}
                  href={`/${lang}/ai-horoscope`}
                  className="button-primary focus-ring px-6 py-3 text-sm"
                  data-analytics-event="deep_guide_personal_reading"
                  data-analytics-label={lang}
                >
                  {lang === "tr" ? "Kişisel yorum oluştur" : "Create a personal reading"}
                </Link>
                <Link
                  prefetch={false}
                  href={`/${lang}/horoscopes`}
                  className="button-secondary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Burç sayfalarına dön" : "Browse daily signs"}
                </Link>
              </div>
            </article>

            <aside className="glass-panel p-6 sm:p-8">
              <p className="eyebrow">{lang === "tr" ? "Kullanım çerçevesi" : "Use it this way"}</p>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                {guide.heroNote}
              </p>
              <div className="mt-5 grid gap-2">
                {guide.journalPrompts.slice(0, 3).map((prompt) => (
                  <p
                    key={prompt}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm leading-6 text-foreground"
                  >
                    {prompt}
                  </p>
                ))}
              </div>
            </aside>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 md:grid-cols-2">
            {guide.sections.map((section) => (
              <GuideBlock key={section.title} title={section.title}>
                <p>{section.body}</p>
              </GuideBlock>
            ))}
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <p className="eyebrow">{lang === "tr" ? "Günlük notlar" : "Journal prompts"}</p>
            <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr" ? "Okumayı yazıya çevir" : "Turn the reading into writing"}
            </h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {guide.journalPrompts.map((prompt) => (
                <div
                  key={prompt}
                  className="rounded-lg border border-line bg-surface-strong px-4 py-4 text-sm leading-7 text-muted"
                >
                  {prompt}
                </div>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <p className="eyebrow">{lang === "tr" ? "Burçlara bağlan" : "Continue by sign"}</p>
            <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr" ? "Rehberi günlük burcunla birlikte kullan" : "Use the guide with your daily sign"}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {lang === "tr"
                ? "Önce burcunun günlük yorumunu oku, sonra bu rehberden sabah, öğleden sonra veya akşam sorusunu seç."
                : "Read your sign's daily page first, then choose the morning, afternoon, or evening prompt from this guide."}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {zodiacSigns.map((sign) => (
                <Link
                  prefetch={false}
                  key={sign.key}
                  href={getLocalizedZodiacPath(lang, sign.key)}
                  className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-line bg-surface-strong px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-surface"
                >
                  {sign.names[lang]}
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={lang === "tr" ? "Daha kısa destek rehberleri" : "Shorter support guides"}
              description={
                lang === "tr"
                  ? "Derin rehberi gündelik okuma alışkanlığına bağlayan haftalık, aylık ve temel astroloji sayfaları."
                  : "Weekly, monthly, and beginner pages that connect the deep guide to a daily reading habit."
              }
              keys={[
                "weeklyHoroscopes",
                "monthlyHoroscopes",
                "astrologyBasics",
                "astrologyTerms",
              ]}
            />
          </div>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {guide.faq.map((item) => (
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
