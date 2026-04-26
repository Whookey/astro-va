import Link from "next/link";
import { notFound } from "next/navigation";

import { EmailSignup } from "@/components/email-signup";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;

  if (lang !== "tr") {
    return {};
  }

  return buildLocaleMetadata({
    locale: lang,
    title: "Erken Erişim | Astrova",
    description:
      "Astrova erken erişim listesine katıl, uygulama yayınlandığında ve test açıldığında ilk sen duy.",
    pathname: "/erken-erisim",
    localizedPathnames: {
      en: "/early-access",
      tr: "/erken-erisim",
    },
  });
}

export default async function ErkenErisimPage({ params }) {
  const { lang } = await params;

  if (lang !== "tr") {
    notFound();
  }

  const copy = getDictionary(lang);
  const pageUrl = `${getBaseUrl()}${getLocalizedRoute(lang, "earlyAccess")}`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Ana sayfa", url: `${getBaseUrl()}/${lang}` },
            { name: "Erken erişim", url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: "Erken Erişim | Astrova",
            description: "Astrova erken erişim listesine katıl ve lansman güncellemelerini kaçırma.",
            url: pageUrl,
          }),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="glass-panel p-6 sm:p-8 lg:p-10">
            <p className="eyebrow cosmic-kicker">Erken erişim</p>
            <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
              İlk katılanlardan ol. Astrova büyürken içeride kal.
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              Bu sayfa gerçek bir erken erişim toplama noktasıdır. E-posta adresin, burcun ve isteğe bağlı kullanıcı adın; yalnızca Astrova erişimi ve lansman güncellemeleri için kullanılır.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "dailyHub")}
                className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                Önce günlük yorumları gör
              </Link>
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "zodiacHub")}
                className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
              >
                Burçları keşfet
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
