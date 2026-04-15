import { notFound } from "next/navigation";
import { Suspense } from "react";

import { AdSlot } from "@/components/ad-slot";
import { CompatibilityTool } from "@/components/compatibility-tool";
import { JsonLd } from "@/components/json-ld";
import { LuckyNumberTool } from "@/components/lucky-number-tool";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TextingTool } from "@/components/texting-tool";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import { buildBreadcrumbJsonLd, buildLocaleMetadata, getBaseUrl } from "@/lib/seo";
import { getToolBySlug, getToolStaticParams } from "@/lib/tools";

const toolComponentMap = {
  texting: TextingTool,
  compatibility: CompatibilityTool,
  "lucky-number": LuckyNumberTool,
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

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
          { name: toolCopy.title, url: pageUrl },
        ])}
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
              <div className="mt-8">
                <Suspense
                  fallback={
                    <div className="rounded-lg border border-line bg-surface-strong p-5 text-sm text-muted">
                      {lang === "tr" ? "Araç yükleniyor..." : "Loading tool..."}
                    </div>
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
              <AdSlot copy={copy.ads} placement={`tool-${toolDefinition.key}-sidebar`} />
              <article className="glass-panel p-6">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {lang === "tr" ? "Hafif tut" : "Keep it light"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {lang === "tr"
                    ? "Bu araçlar eğlence içindir. Sonucu paylaşabilir, gülebilir ve sonra gerçek konuşmayı kendi sezginle sürdürebilirsin."
                    : "These tools are for entertainment. Share the result, smile at it, and let real conversations stay guided by your own judgment."}
                </p>
              </article>
            </div>
          </section>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
