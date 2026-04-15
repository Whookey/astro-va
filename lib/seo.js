import { defaultLocale, locales } from "@/lib/i18n";

export const siteName = "Astro-va";

export function getBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "http://localhost:3000"
  );
}

function getOpenGraphLocale(locale) {
  return locale === "tr" ? "tr_TR" : "en_US";
}

export function buildLocaleAlternates(pathname = "/", localizedPathnames) {
  const canonicalPath = pathname === "/" ? "" : pathname;
  const languages = Object.fromEntries(
    locales.map((locale) => {
      const localizedPath = localizedPathnames?.[locale] ?? canonicalPath;

      return [locale, `/${locale}${localizedPath}`];
    }),
  );

  const defaultPath = localizedPathnames?.[defaultLocale] ?? canonicalPath;
  languages["x-default"] = `/${defaultLocale}${defaultPath}`;

  return languages;
}

export function buildLocaleMetadata({
  locale,
  title,
  description,
  pathname = "",
  localizedPathnames,
}) {
  const baseUrl = getBaseUrl();
  const resolvedPath = localizedPathnames?.[locale] ?? pathname;
  const localizedPath = `/${locale}${resolvedPath}`;
  const canonicalUrl = new URL(localizedPath, baseUrl).toString();

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: buildLocaleAlternates(pathname, localizedPathnames),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: getOpenGraphLocale(locale),
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => getOpenGraphLocale(item)),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebsiteJsonLd({ locale, title, description }) {
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    alternateName: title,
    url: `${baseUrl}/${locale}`,
    inLanguage: locale,
    description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/${locale}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleJsonLd({
  locale,
  title,
  description,
  url,
  datePublished,
  dateModified,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale,
    url,
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: siteName,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
    },
  };
}
