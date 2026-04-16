import Link from "next/link";
import { notFound } from "next/navigation";

import { CompatibilityTool } from "@/components/compatibility-tool";
import { ContextualLinks } from "@/components/contextual-links";
import { GuideLinks } from "@/components/guide-links";
import { JsonLd } from "@/components/json-ld";
import { LuckyNumberTool } from "@/components/lucky-number-tool";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TextingTool } from "@/components/texting-tool";
import { getToolPageContent } from "@/lib/editorial";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import { getToolDiscoveryLinks } from "@/lib/internal-links";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebApplicationJsonLd,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedToolPath, getToolBySlug, getToolStaticParams, toolDefinitions } from "@/lib/tools";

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

  const contextualLinks = getToolDiscoveryLinks(
    lang,
    toolDefinition.key,
    toolContent.relatedSigns,
  );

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
                <ToolComponent
                  copy={toolCopy}
                  shareCopy={copy.tools.share}
                  language={lang}
                />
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
            <ContextualLinks
              compact
              eyebrow={lang === "tr" ? "Sonraki adım" : "Next step"}
              title={lang === "tr" ? "Sonucu bağlama oturt" : "Give the result context"}
              description={
                lang === "tr"
                  ? "Mini sonucu hafif tut; burç sayfaları ve rehberlerle daha sakin bir okuma yolu aç."
                  : "Keep the mini result light, then continue through sign pages and guide context."
              }
              items={contextualLinks}
            />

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
              title={lang === "tr" ? "Sonucu daha sakin oku" : "Read the result with context"}
              description={
                lang === "tr"
                  ? "Mini araçları eğlenceli tut; daha iyi kararlar için ilgili rehberlerle devam et."
                  : "Keep the mini tool playful, then continue with guide pages for better context."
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
