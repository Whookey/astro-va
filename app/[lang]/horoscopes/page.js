import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { SignMemory } from "@/components/sign-memory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildBreadcrumbJsonLd, buildLocaleMetadata, getBaseUrl } from "@/lib/seo";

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
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
          { name: copy.horoscopes.title, url: `${getBaseUrl()}/${lang}/horoscopes` },
        ])}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="glass-panel reveal p-5 sm:p-8 lg:p-10">
            <div>
              <p className="eyebrow">{copy.horoscopes.eyebrow}</p>
              <h1 className="display-font mt-4 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
                {copy.horoscopes.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.horoscopes.description}
              </p>
              <Link prefetch={false}
                href={`/${lang}/ai-horoscope`}
                className="button-secondary focus-ring mt-6 inline-flex px-6 py-3 text-sm sm:w-auto"
                data-analytics-event="horoscopes_personal_reading"
                data-analytics-label={lang}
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
