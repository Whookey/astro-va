import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { PremiumLockedCard } from "@/components/premium-locked-card";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n";
import { getUserProfile, isProfileComplete } from "@/lib/profile";
import { buildLocaleMetadata } from "@/lib/seo";

const AiHoroscopeForm = dynamic(
  () =>
    import("@/components/ai-horoscope-form").then(
      (module) => module.AiHoroscopeForm,
    ),
  {
    loading: () => (
      <div className="glass-panel rounded-[1.75rem] p-6 text-sm text-muted">
        Form hazırlanıyor...
      </div>
    ),
  },
);

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.ai.meta.title,
    description: copy.ai.meta.description,
    pathname: "/ai-horoscope",
  });
}

export default async function AiHoroscopePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const user = await getCurrentUser();

  if (!user) {
    redirect(`/${lang}/login`);
  }

  const profile = user ? await getUserProfile(user.id) : null;

  if (!isProfileComplete(profile)) {
    redirect(`/${lang}/profile`);
  }

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
              <div className="float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
              <div className="absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                {copy.ai.eyebrow}
              </p>
              <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {copy.ai.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.ai.description}
              </p>
              <div className="mt-8">
                <AiHoroscopeForm
                  lang={lang}
                  copy={copy.ai}
                  viewerEmail={user?.email || ""}
                  profile={profile}
                />
              </div>
            </article>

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
