import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CompatibilityTool } from "@/components/compatibility-tool";
import { GuideLinks } from "@/components/guide-links";
import { JsonLd } from "@/components/json-ld";
import { LuckyNumberTool } from "@/components/lucky-number-tool";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TextingTool } from "@/components/texting-tool";
import { getToolPageContent } from "@/lib/editorial";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebApplicationJsonLd,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedToolPath, getToolBySlug, getToolStaticParams, toolDefinitions } from "@/lib/tools";
import { getLocalizedZodiacPath, getZodiacByKey } from "@/lib/zodiac";

const toolComponentMap = {
  texting: TextingTool,
  compatibility: CompatibilityTool,
  "lucky-number": LuckyNumberTool,
};

const guideKeysByTool = {
  texting: ["weeklyHoroscopes", "zodiacTraits", "astrologyBasics"],
  compatibility: ["zodiacCompatibility", "zodiacTraits", "astrologyBasics"],
  "lucky-number": ["weeklyHoroscopes", "monthlyHoroscopes", "astrologyTerms"],
};

function ToolStaticFallback({ copy, language, toolContent }) {
  const fields = Object.entries(copy.fields || {});

  return (
    <div className="grid gap-4 rounded-lg border border-line bg-surface-strong p-5">
      <p className="text-sm leading-7 text-muted">
        {language === "tr"
          ? "Form etkileşime açılırken nasıl kullanılır bölümünü okuyabilirsin. Sayfa boş değil; sonuç örneği ve güven notları hemen aşağıda."
          : "While the tool becomes interactive, you can read the usage notes on this page. The form becomes ready in a moment."}
      </p>
      <div className="grid gap-3">
        {fields.map(([field, label]) => (
          <label key={field} className="grid gap-2 text-sm font-medium text-foreground">
            {label}
            <input
              className="input-field"
              disabled
              placeholder={language === "tr" ? "Hazırlanıyor" : "Preparing"}
            />
          </label>
        ))}
        <button
          type="button"
          disabled
          className="button-primary focus-ring px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        >
          {copy.submit}
        </button>
      </div>
      <div className="rounded-lg border border-line bg-surface px-4 py-3">
        <h3 className="text-sm font-bold text-foreground">{copy.resultTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-muted">{toolContent.example}</p>
      </div>
    </div>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getToolStaticParams();
}

export async function generateMetadata({ params }) {
  const { lang, tool } = await params;

  if (!isSupportedLocale(lang)) {
    return {};
  }

  const toolDefinition = getToolBySlug(lang, tool);

  if (!toolDefinition) {
    return {};
  }

  const copy = getDictionary(lang);
  const toolCopy =
    toolDefinition.key === "texting"
      ? copy.tools.texting
      : toolDefinition.key === "compatibility"
        ? copy.tools.compatibility
        : copy.tools.luckyNumber;

  return buildLocaleMetadata({
    locale: lang,
    title: toolCopy.metaTitle,
    description: toolCopy.metaDescription,
    pathname: `/tools/${tool}`,
    localizedPathnames: {
      en: `/tools/${toolDefinition.slugs.en}`,
      tr: `/tools/${toolDefinition.slugs.tr}`,
    },
  });
}

export default async function ToolPage({ params }) {
  const { lang, tool } = await params;

  if (!isSupportedLocale(lang)) {
    notFound();
  }

  const toolDefinition = getToolBySlug(lang, tool);

  if (!toolDefinition) {
    notFound();
  }

  const copy = getDictionary(lang);
  const ToolComponent = toolComponentMap[toolDefinition.key];
  const toolCopy =
    toolDefinition.key === "texting"
      ? copy.tools.texting
      : toolDefinition.key === "compatibility"
        ? copy.tools.compatibility
        : copy.tools.luckyNumber;
  const pageUrl = `${getBaseUrl()}/${lang}/tools/${tool}`;
  const toolContent = getToolPageContent(toolDefinition.key, lang);
  const relatedTools = toolDefinitions.filter((item) => item.key !== toolDefinition.key);

  if (!toolContent) {
    notFound();
  }

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: toolCopy.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: toolCopy.metaTitle,
            description: toolCopy.metaDescription,
            url: pageUrl,
          }),
          buildWebApplicationJsonLd({
            locale: lang,
            name: toolCopy.title,
            description: toolCopy.metaDescription,
            url: pageUrl,
          }),
          buildFaqJsonLd(toolContent.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="glass-panel card-hover p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">{toolCopy.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {toolCopy.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {toolCopy.description}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                {toolContent.what}
              </p>
              <div className="mt-8">
                <Suspense
                  fallback={
                    <ToolStaticFallback
                      copy={toolCopy}
                      language={lang}
                      toolContent={toolContent}
                    />
                  }
                >
                  <ToolComponent
                    copy={toolCopy}
                    shareCopy={copy.tools.share}
                    language={lang}
                  />
                </Suspense>
              </div>
            </article>

            <div className="grid content-start gap-4">
              <article className="glass-panel p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {lang === "tr" ? "Nasıl kullanılır?" : "How to use it"}
                </h2>
                <ol className="mt-4 grid gap-3 text-sm leading-7 text-muted">
                  {toolContent.how.map((step) => (
                    <li key={step} className="rounded-lg border border-line bg-surface-strong px-4 py-3">
                      {step}
                    </li>
                  ))}
                </ol>
              </article>
              <article className="glass-panel p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {toolContent.exampleTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{toolContent.example}</p>
              </article>
              <article className="glass-panel p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {lang === "tr" ? "Hafif tut" : "Keep it light"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{toolContent.disclaimer}</p>
              </article>
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <article className="glass-panel p-6 sm:p-8">
              <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                {lang === "tr" ? "İlgili burç okumaları" : "Related sign readings"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {lang === "tr"
                  ? "Sonucu eğlenceli tut, sonra günlük burç sayfalarından daha sakin bir bağlam al."
                  : "Keep the result playful, then use daily sign pages for calmer context."}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {toolContent.relatedSigns.map((key) => {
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

            <article className="glass-panel p-6 sm:p-8">
              <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                {lang === "tr" ? "Diğer mini araçlar" : "Other mini tools"}
              </h2>
              <div className="mt-5 grid gap-3">
                {relatedTools.map((item) => {
                  const overview = copy.tools.overview.find((entry) => entry.key === item.key);

                  return (
                    <Link
                      prefetch={false}
                      key={item.key}
                      href={getLocalizedToolPath(lang, item.key)}
                      className="focus-ring rounded-lg border border-line bg-surface-strong px-4 py-3 transition hover:bg-surface"
                    >
                      <h3 className="text-sm font-bold text-foreground">{overview?.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{overview?.description}</p>
                    </Link>
                  );
                })}
              </div>
            </article>
          </section>

          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={lang === "tr" ? "Sonucu bağlama oturt" : "Put the result in context"}
              description={
                lang === "tr"
                  ? "Mini araçları eğlenceli tut; daha sakin kararlar için burç rehberleriyle devam et."
                  : "Keep the mini tool playful, then continue with calmer guide pages for context."
              }
              keys={guideKeysByTool[toolDefinition.key]}
            />
          </div>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {toolContent.faq.map((item) => (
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
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
