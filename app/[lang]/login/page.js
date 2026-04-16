import Link from "next/link";

import { LoginPanel } from "@/components/login-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { getLoginCopy } from "@/lib/login-copy";
import { buildLocaleMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getLoginCopy(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    pathname: "/login",
    index: false,
  });
}

export default async function LoginPage({ params, searchParams }) {
  const { lang } = await params;
  const query = await searchParams;
  const siteCopy = getDictionary(lang);
  const copy = getLoginCopy(lang);
  const initialMode = query?.mode === "register" ? "register" : "login";
  const oauthErrorCode = typeof query?.error === "string" ? query.error : "";

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={siteCopy.header} navigation={siteCopy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="auth-panel grid gap-6 p-5 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <article>
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                {copy.description}
              </p>
              <div className="mt-6 grid gap-3">
                {copy.benefits.map((item) => (
                  <p
                    key={item}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm leading-6 text-foreground"
                  >
                    {item}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  prefetch={false}
                  href={`/${lang}/horoscopes`}
                  className="button-secondary focus-ring px-5 py-3 text-sm"
                >
                  {lang === "tr" ? "Hesapsız burçları oku" : "Read signs without an account"}
                </Link>
                <Link
                  prefetch={false}
                  href={`/${lang}/privacy`}
                  className="button-secondary focus-ring px-5 py-3 text-sm"
                >
                  {lang === "tr" ? "Gizlilik notu" : "Privacy note"}
                </Link>
              </div>
            </article>

            <LoginPanel
              lang={lang}
              copy={copy}
              initialMode={initialMode}
              oauthErrorCode={oauthErrorCode}
            />
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <p className="eyebrow">{copy.trustTitle}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {copy.trustItems.map((item) => (
                <p
                  key={item}
                  className="rounded-lg border border-line bg-surface-strong px-4 py-4 text-sm leading-7 text-muted"
                >
                  {item}
                </p>
              ))}
            </div>
          </section>
        </main>
        <SiteFooter lang={lang} copy={siteCopy.footer} />
      </div>
    </div>
  );
}
