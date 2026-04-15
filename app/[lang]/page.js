import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { HeroSection } from "@/components/hero-section";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { PremiumPreview } from "@/components/premium-preview";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolsShowcase } from "@/components/tools-showcase";
import { getDictionary } from "@/lib/i18n";
import { buildWebsiteJsonLd } from "@/lib/seo";

export default async function LocalizedHomePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={buildWebsiteJsonLd({
          locale: lang,
          title: copy.meta.title,
          description: copy.meta.description,
        })}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <Reveal delay={0}>
            <HeroSection lang={lang} copy={copy.home.hero} />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8">
              <AdSlot copy={copy.ads} />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />
          </Reveal>

          <Reveal delay={160}>
            <section className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-[1.05fr_0.95fr]">
              <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
                <div className="float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
                <div className="absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  {copy.home.sections.ai.eyebrow}
                </p>
                <h2 className="display-font mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                  {copy.home.sections.ai.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                  {copy.home.sections.ai.description}
                </p>
                <Link
                  href={`/${lang}/ai-horoscope`}
                  className="button-primary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
                >
                  {copy.home.sections.ai.cta}
                </Link>
              </article>

              <AdSlot copy={copy.ads} className="h-full" />
            </section>
          </Reveal>

          <Reveal delay={160}>
            <ToolsShowcase
              lang={lang}
              copy={copy.home.sections.tools}
              items={copy.tools.overview}
            />
          </Reveal>
          <Reveal delay={170}>
            <PremiumPreview
              lang={lang}
              sectionCopy={copy.home.sections.premium}
              premiumCopy={copy.premium}
            />
          </Reveal>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
