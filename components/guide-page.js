import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { GuideLinks } from "@/components/guide-links";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDisplayDate } from "@/lib/date";
import { editorialLastUpdated } from "@/lib/editorial";
import { getGuideCopy, getGuidePath } from "@/lib/guide-pages";
import { getDictionary } from "@/lib/i18n";
import { getGuideDiscoveryLinks } from "@/lib/internal-links";
import { getDeepGuidePath } from "@/lib/routes";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedToolPath } from "@/lib/tools";
import { getLocalizedZodiacPath, getZodiacByKey } from "@/lib/zodiac";

function getRelatedSignItems(keys, lang) {
  return keys
    .map((key) => getZodiacByKey(key))
    .filter(Boolean)
    .map((sign) => ({
      key: sign.key,
      name: sign.names[lang],
      label:
        lang === "tr"
          ? `${sign.names[lang]} günlük burç yorumu`
          : `${sign.names[lang]} daily horoscope`,
      href: getLocalizedZodiacPath(lang, sign.key),
    }));
}

export function GuidePage({ lang, guideKey }) {
  const siteCopy = getDictionary(lang);
  const guide = getGuideCopy(guideKey, lang);
  const pageUrl = `${getBaseUrl()}${getGuidePath(lang, guideKey)}`;
  const lastUpdated = formatDisplayDate(new Date(editorialLastUpdated), lang);
  const relatedSigns = getRelatedSignItems(guide.relatedSigns || [], lang);
  const moreGuideKeys = guide.relatedGuides || [];
  const guideDiscoveryLinks = getGuideDiscoveryLinks(lang, guideKey, guide.relatedSigns || []);

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: guide.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: guide.metaTitle,
            description: guide.description,
            url: pageUrl,
          }),
          buildArticleJsonLd({
            locale: lang,
            title: guide.metaTitle,
            description: guide.description,
            url: pageUrl,
            datePublished: editorialLastUpdated,
            dateModified: editorialLastUpdated,
          }),
          buildFaqJsonLd(guide.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={siteCopy.header} navigation={siteCopy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
            <article className="glass-panel reveal card-hover p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">{guide.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {guide.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
                {guide.intro}
              </p>
              <p className="mt-4 text-xs leading-6 text-muted">
                {lang === "tr" ? "Son gözden geçirme" : "Last reviewed"}: {lastUpdated}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  prefetch={false}
                  href={`/${lang}/horoscopes`}
                  className="button-primary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Günlük burçları oku" : "Read daily signs"}
                </Link>
                <Link
                  prefetch={false}
                  href={getDeepGuidePath(lang)}
                  className="button-secondary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Derin rehbere geç" : "Open the deep guide"}
                </Link>
              </div>
            </article>

            <aside className="glass-panel p-6 sm:p-8">
              <p className="eyebrow">
                {lang === "tr" ? "Hızlı kullanım" : "Quick use"}
              </p>
              <h2 className="display-font mt-3 text-2xl font-semibold text-foreground">
                {lang === "tr" ? "Bu sayfadan ne almalı?" : "What to take from this page"}
              </h2>
              <div className="mt-5 grid gap-3">
                {guide.highlights.map((item) => (
                  <p
                    key={item}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm leading-6 text-foreground"
                  >
                    {item}
                  </p>
                ))}
              </div>
              {guide.toolKey ? (
                <Link
                  prefetch={false}
                  href={getLocalizedToolPath(lang, guide.toolKey)}
                  className="button-secondary focus-ring mt-5 px-5 py-3 text-sm"
                  data-analytics-event="guide_tool_click"
                  data-analytics-label={guide.key}
                >
                  {lang === "tr" ? "Uyum aracını dene" : "Try the compatibility tool"}
                </Link>
              ) : null}
            </aside>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 md:grid-cols-3">
            {guide.sections.map((section) => (
              <article key={section.title} className="glass-panel p-5 sm:p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {section.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{section.body}</p>
              </article>
            ))}
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <article>
                <p className="eyebrow">
                  {lang === "tr" ? "Burçlarla bağla" : "Connect by sign"}
                </p>
                <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {lang === "tr"
                    ? "Rehberi günlük burç sayfalarıyla birlikte kullan"
                    : "Use this guide with daily sign pages"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                  {lang === "tr"
                    ? "Önce ilgili burç sayfasını aç, sonra bu rehberdeki çerçeveyi tek pratik soruya indir. Böylece okuma sadece bilgi değil, geri dönülebilir bir alışkanlık olur."
                    : "Open the relevant sign page first, then turn this guide into one practical question. The reading becomes a repeatable habit, not just information."}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {relatedSigns.map((sign) => (
                    <Link
                      prefetch={false}
                      key={sign.key}
                      href={sign.href}
                      className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-line bg-surface-strong px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-surface"
                    >
                      {sign.label}
                    </Link>
                  ))}
                </div>
              </article>

              <article>
                <p className="eyebrow">
                  {lang === "tr" ? "Araç ve bağlam" : "Tools and context"}
                </p>
                <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {lang === "tr" ? "Okumayı kullanılır hale getir" : "Make the reading usable"}
                </h2>
                <div className="mt-5 grid gap-3">
                  {guideDiscoveryLinks.slice(2).map((item) => (
                    <Link
                      prefetch={false}
                      key={`${item.href}-${item.label}`}
                      href={item.href}
                      className="focus-ring rounded-lg border border-line bg-surface-strong px-4 py-3 transition hover:bg-surface"
                    >
                      <h3 className="text-sm font-bold text-foreground">{item.label}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                    </Link>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={lang === "tr" ? "Sonraki sakin okuma" : "Next calm reading"}
              description={
                lang === "tr"
                  ? "Aynı konuyu büyütmeden, ilişkili bir rehberle bağlamı genişlet."
                  : "Stay in the same topic cluster without turning the reading into noise."
              }
              keys={moreGuideKeys}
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
        <SiteFooter lang={lang} copy={siteCopy.footer} />
      </div>
    </div>
  );
}
