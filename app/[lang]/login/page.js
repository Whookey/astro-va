import { Suspense } from "react";

import { LoginPanel } from "@/components/login-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

const pageCopy = {
  tr: {
    title: "Giriş Yap ve Burcunu Kişiselleştir | Astro-va",
    description:
      "E-posta veya Google ile giriş yap, doğum tarihini kaydet ve Astro-va ana ekranında kendi burcuna göre günlük yorumları gör.",
  },
  en: {
    title: "Sign In and Personalize Your Horoscope | Astro-va",
    description:
      "Sign in with email or Google, save your birth date, and see daily horoscope notes for your own sign on the Astro-va homepage.",
  },
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = pageCopy[lang] || pageCopy.en;

  return buildLocaleMetadata({
    locale: lang,
    title: copy.title,
    description: copy.description,
    pathname: "/login",
    index: false,
  });
}

export default async function LoginPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <Suspense fallback={<div className="auth-panel p-6 text-muted">...</div>}>
            <LoginPanel lang={lang} />
          </Suspense>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
