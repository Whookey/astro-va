import { notFound } from "next/navigation";

import { getDictionary, isSupportedLocale, locales } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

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

  return <div lang={lang}>{children}</div>;
}
