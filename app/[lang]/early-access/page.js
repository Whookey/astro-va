import { notFound } from "next/navigation";
import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildLocaleMetadata, buildWebPageJsonLd, getBaseUrl } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    return {};
  }

  return buildLocaleMetadata({
    locale: lang,
    title: lang === "tr" ? "Erken Erişim | Astrova" : "Early Access | Astrova",
    description:
      lang === "tr"
        ? "Astrova erken erişim listesine katıl, uygulama yayınlandığında ve test açıldığında ilk sen duy."
        : "Join the Astrova early access list and be among the first to hear about launch timing and test availability.",
    pathname: getLocalizedRoute(lang, "earlyAccess").replace(`/${lang}`, ""),
    localizedPathnames: {
      en: "/early-access",
      tr: "/erken-erisim",
    },
  });
}

export default async function EarlyAccessPage({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    notFound();
  }
  const copy = getDictionary(lang);
  const pageUrl = `${getBaseUrl()}${getLocalizedRoute(lang, "earlyAccess")}`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: lang === "tr" ? "Erken erişim" : "Early access", url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: lang === "tr" ? "Erken Erişim | Astrova" : "Early Access | Astrova",
            description:
              lang === "tr"
                ? "Astrova erken erişim listesine katıl ve lansman güncellemelerini kaçırma."
                : "Join the Astrova early access list and stay close to launch updates.",
            url: pageUrl,
          }),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="glass-panel p-6 sm:p-8 lg:p-10">
            <p className="eyebrow cosmic-kicker">
              {lang === "tr" ? "Erken erişim" : "Early access"}
            </p>
            <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
              {lang === "tr"
                ? "İlk katılanlardan ol. Astrova büyürken içeride kal."
                : "Join early and stay close as Astrova grows."}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {lang === "tr"
                ? "Bu sayfa gerçek bir erken erişim toplama noktasıdır. E-posta adresin, burcun ve isteğe bağlı kullanıcı adın; yalnızca Astrova erişimi ve lansman güncellemeleri için kullanılır."
                : "This page is a real early access collection point. Your email, zodiac sign, and optional username are used only for Astrova access and launch updates."}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "dailyHub")}
                className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                {lang === "tr" ? "Önce günlük yorumları gör" : "Browse daily horoscope first"}
              </Link>
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "zodiacHub")}
                className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                {lang === "tr" ? "Burçları keşfet" : "Explore zodiac signs"}
              </Link>
            </div>
          </section>

          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
