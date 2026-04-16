import { permanentRedirect } from "next/navigation";

import { DeepGuidePage, generateDeepGuideMetadata } from "@/components/deep-guide-page";
import { isSupportedLocale } from "@/lib/i18n";
import { getDeepGuidePath } from "@/lib/routes";

export async function generateMetadata({ params }) {
  const { lang } = await params;

  return generateDeepGuideMetadata(lang);
}

export default async function EnglishDeepGuideRoute({ params }) {
  const { lang } = await params;

  if (lang !== "en") {
    permanentRedirect(getDeepGuidePath(isSupportedLocale(lang) ? lang : "en"));
  }

  return <DeepGuidePage lang={lang} />;
}

