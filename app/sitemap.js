import { locales } from "@/lib/i18n";
import { getAllGuideSitemapEntries } from "@/lib/guide-pages";
import { getLocalizedStaticPath } from "@/lib/routes";
import { getBaseUrl } from "@/lib/seo";
import { toolDefinitions } from "@/lib/tools";
import { zodiacSigns } from "@/lib/zodiac";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = getBaseUrl();
  const sharedLocalizedPages = [
    "horoscopes",
    "ai-horoscope",
    "about",
    "privacy",
    "cookies",
    "terms",
    "disclaimer",
    "contact",
  ];
  const entries = [];

  for (const locale of locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    });

    entries.push({
      url: `${baseUrl}/${locale}${getLocalizedStaticPath(locale, "deepGuide")}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    });

    for (const page of sharedLocalizedPages) {
      entries.push({
        url: `${baseUrl}/${locale}/${page}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const zodiac of zodiacSigns) {
      entries.push({
        url: `${baseUrl}/${locale}/${zodiac.slugs[locale]}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.9,
      });
    }

    for (const tool of toolDefinitions) {
      entries.push({
        url: `${baseUrl}/${locale}/tools/${tool.slugs[locale]}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries.concat(getAllGuideSitemapEntries(baseUrl));
}
