import { locales } from "@/lib/i18n";
import { editorialLastUpdated } from "@/lib/editorial";
import { getAllGuideSitemapEntries } from "@/lib/guide-pages";
import { getLocalizedStaticPath } from "@/lib/routes";
import { getBaseUrl } from "@/lib/seo";
import { toolDefinitions } from "@/lib/tools";
import { zodiacSigns } from "@/lib/zodiac";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = getBaseUrl();
  const today = new Date();
  const editorialDate = new Date(editorialLastUpdated);
  const sharedLocalizedPages = [
    "zodiacHub",
    "dailyHub",
    "compatibility",
    "earlyAccess",
    "privacy",
    "terms",
    "contact",
    "deepGuide",
    "ai-horoscope",
    "about",
    "cookies",
    "disclaimer",
  ];
  const entries = [];

  for (const locale of locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: today,
      changeFrequency: "daily",
      priority: 1,
    });

    for (const page of sharedLocalizedPages) {
      entries.push({
        url:
          page.startsWith("/")
            ? `${baseUrl}/${locale}${page}`
            : page.includes("Hub") ||
                ["compatibility", "earlyAccess", "privacy", "terms", "contact", "deepGuide"].includes(page)
              ? `${baseUrl}/${locale}${getLocalizedStaticPath(locale, page)}`
              : `${baseUrl}/${locale}/${page}`,
        lastModified: editorialDate,
        changeFrequency: page === "dailyHub" ? "daily" : "weekly",
        priority: 0.8,
      });
    }

    for (const zodiac of zodiacSigns) {
      entries.push({
        url: `${baseUrl}/${locale}${locale === "tr" ? "/burclar" : "/zodiac"}/${zodiac.routeSlugs?.[locale] || zodiac.slugs[locale]}`,
        lastModified: today,
        changeFrequency: "daily",
        priority: 0.9,
      });
    }

    for (const tool of toolDefinitions) {
      entries.push({
        url: `${baseUrl}/${locale}/tools/${tool.slugs[locale]}`,
        lastModified: editorialDate,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries.concat(getAllGuideSitemapEntries(baseUrl));
}
