import dynamic from "next/dynamic";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { PremiumLockedCard } from "@/components/premium-locked-card";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";
import { getToolBySlug, getToolStaticParams } from "@/lib/tools";

const TextingTool = dynamic(
  () => import("@/components/texting-tool").then((module) => module.TextingTool),
  {
    loading: () => (
      <div className="glass-panel rounded-[1.75rem] p-6 text-sm text-muted">
        Loading tool...
      </div>
    ),
  },
);

const CompatibilityTool = dynamic(
  () =>
    import("@/components/compatibility-tool").then(
      (module) => module.CompatibilityTool,
    ),
  {
    loading: () => (
      <div className="glass-panel rounded-[1.75rem] p-6 text-sm text-muted">
        Loading tool...
      </div>
    ),
  },
);

const LuckyNumberTool = dynamic(
  () =>
    import("@/components/lucky-number-tool").then(
      (module) => module.LuckyNumberTool,
    ),
  {
    loading: () => (
      <div className="glass-panel rounded-[1.75rem] p-6 text-sm text-muted">
        Loading tool...
      </div>
    ),
  },
);

const toolComponentMap = {
  texting: TextingTool,
  compatibility: CompatibilityTool,
  "lucky-number": LuckyNumberTool,
};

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

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal from="left" delay={0}>
              <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
                <div className="float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
                <div className="absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  {toolCopy.eyebrow}
                </p>
                <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {toolCopy.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {toolCopy.description}
                </p>
                <div className="mt-8">
                  <ToolComponent
                    copy={toolCopy}
                    shareCopy={copy.tools.share}
                    language={lang}
                  />
                </div>
              </article>
            </Reveal>

            <Reveal from="right" delay={140}>
              <div className="grid gap-4">
                <PremiumLockedCard lang={lang} copy={copy.premium} />
                <AdSlot copy={copy.ads} />
              </div>
            </Reveal>
          </section>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
