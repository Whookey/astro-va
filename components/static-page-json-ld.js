import { JsonLd } from "@/components/json-ld";
import { buildFaqJsonLd, buildWebPageJsonLd, getBaseUrl } from "@/lib/seo";

export function StaticPageJsonLd({ lang, page, pathname }) {
  const url = `${getBaseUrl()}/${lang}${pathname}`;
  const data = [
    buildWebPageJsonLd({
      locale: lang,
      title: page.metaTitle,
      description: page.description,
      url,
    }),
    buildFaqJsonLd(page.faq),
  ].filter(Boolean);

  return <JsonLd data={data} />;
}
