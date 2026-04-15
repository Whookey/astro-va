import { AdSlot } from "@/components/ad-slot";
import { PremiumLockedCard } from "@/components/premium-locked-card";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.premium.meta.title,
    description: copy.premium.meta.description,
    pathname: "/premium",
  });
}

export default async function PremiumPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal from="left" delay={0}>
              <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
                <div className="float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
                <div className="absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  {copy.premium.eyebrow}
                </p>
                <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {copy.premium.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {copy.premium.description}
                </p>
                <div className="mt-6 grid gap-3">
                  {copy.premium.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="rounded-[1.2rem] border border-line bg-surface-strong px-4 py-3 text-sm text-foreground"
                    >
                      {bullet}
                    </div>
                  ))}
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
