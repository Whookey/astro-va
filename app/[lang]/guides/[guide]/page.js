import { notFound } from "next/navigation";

import { GuidePage } from "@/components/guide-page";
import {
  getGuideBasePath,
  getGuideBySlug,
  getGuideCopy,
  getGuideStaticParams,
} from "@/lib/guide-pages";
import { buildLocaleMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGuideStaticParams("en");
}

export async function generateMetadata({ params }) {
  const { lang, guide } = await params;

  if (lang !== "en") {
    return {};
  }

  const definition = getGuideBySlug(lang, guide);

  if (!definition) {
    return {};
  }

  const copy = getGuideCopy(definition.key, lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.metaTitle,
    description: copy.description,
    pathname: `${getGuideBasePath(lang)}/${definition.slugs[lang]}`,
    localizedPathnames: {
      en: `${getGuideBasePath("en")}/${definition.slugs.en}`,
      tr: `${getGuideBasePath("tr")}/${definition.slugs.tr}`,
    },
  });
}

export default async function EnglishGuideRoute({ params }) {
  const { lang, guide } = await params;

  if (lang !== "en") {
    notFound();
  }

  const definition = getGuideBySlug(lang, guide);

  if (!definition) {
    notFound();
  }

  return <GuidePage lang={lang} guideKey={definition.key} />;
}
