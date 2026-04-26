import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StaticContentPage } from "@/components/static-content-page";
import { StaticPageJsonLd } from "@/components/static-page-json-ld";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import { buildLocaleMetadata } from "@/lib/seo";
import { getStaticPageCopy } from "@/lib/static-pages";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const page = getStaticPageCopy("contact", lang);

  return buildLocaleMetadata({
    locale: lang,
    title: page.metaTitle,
    description: page.description,
    pathname: getLocalizedRoute(lang, "contact").replace(`/${lang}`, ""),
    localizedPathnames: {
      en: "/contact",
      tr: "/iletisim",
    },
  });
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  if (lang === "tr") {
    redirect("/tr/iletisim");
  }
  const copy = getDictionary(lang);
  const page = getStaticPageCopy("contact", lang);

  return (
    <div className="page-shell min-h-screen">
      <StaticPageJsonLd
        lang={lang}
        page={page}
        pathname={getLocalizedRoute(lang, "contact").replace(`/${lang}`, "")}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <StaticContentPage lang={lang} page={page} contact />
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
