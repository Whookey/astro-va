import { notFound } from "next/navigation";

import { getDictionary, isSupportedLocale, locales } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;

  if (!isSupportedLocale(lang)) {
    return {};
  }

  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

export default async function LocaleLayout({ children, params }) {
  const { lang } = await params;

  if (!isSupportedLocale(lang)) {
    notFound();
  }

  const skipLabel = lang === "tr" ? "Ana içeriğe geç" : "Skip to main content";

  return (
    <div lang={lang}>
      <a
        href="#main-content"
        className="focus-ring fixed left-3 top-3 z-[100] -translate-y-24 rounded-lg bg-foreground px-4 py-3 text-sm font-bold text-background transition focus-visible:translate-y-0"
      >
        {skipLabel}
      </a>
      {children}
    </div>
  );
}
