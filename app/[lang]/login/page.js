import dynamic from "next/dynamic";

import { AdSlot } from "@/components/ad-slot";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

const LoginForm = dynamic(
  () => import("@/components/login-form").then((module) => module.LoginForm),
  {
    loading: () => (
      <div className="glass-panel rounded-[1.75rem] p-6 text-sm text-muted">
        Loading login form...
      </div>
    ),
  },
);

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.login.meta.title,
    description: copy.login.meta.description,
    pathname: "/login",
  });
}

export default async function LoginPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const user = await getCurrentUser();

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal from="left" delay={0}>
              <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
                <div className="float-orb absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
                <div className="absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  {copy.login.eyebrow}
                </p>
                <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {copy.login.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {copy.login.description}
                </p>

                <div className="mt-8">
                  {user ? (
                    <div className="glass-panel rounded-[1.5rem] p-5 text-sm text-foreground">
                      {copy.login.alreadySignedIn}
                    </div>
                  ) : (
                    <LoginForm lang={lang} copy={copy.login} />
                  )}
                </div>
              </article>
            </Reveal>

            <Reveal from="right" delay={140}>
              <AdSlot copy={copy.ads} />
            </Reveal>
          </section>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
