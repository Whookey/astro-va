import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { SignMemory } from "@/components/sign-memory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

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

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="glass-panel relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
            <div className="relative z-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                {copy.horoscopes.eyebrow}
              </p>
              <h1 className="display-font mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
                {copy.horoscopes.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.horoscopes.description}
              </p>
              <Link
                href={`/${lang}/ai-horoscope`}
                className="button-secondary focus-ring mt-6 inline-flex px-6 py-3 text-sm sm:w-auto"
              >
                {copy.horoscopes.aiCta}
              </Link>
            </div>
          </section>

          <div className="mt-5">
            <SignMemory lang={lang} />
          </div>

          <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />

          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
