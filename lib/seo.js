import { defaultLocale, locales } from "@/lib/i18n";

export const siteName = "Astro-va";

const productionBaseUrl = "https://astro-va.netlify.app";
const legacyCanonicalHosts = new Set(["astro-va.com", "www.astro-va.com"]);

function normalizeBaseUrl(value) {
  const rawValue = value?.trim()?.replace(/^['"]|['"]$/g, "");

  if (!rawValue) {
    return null;
  }

  try {
    const url = new URL(rawValue);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function getBaseUrl() {
  const configuredUrl = normalizeBaseUrl(process.env.NEXT_PUBLIC_APP_URL);

  if (configuredUrl) {
    const configuredHost = new URL(configuredUrl).hostname;

    if (
      process.env.NODE_ENV !== "production" ||
      !legacyCanonicalHosts.has(configuredHost)
    ) {
      return configuredUrl;
    }
  }

  const netlifyUrl = normalizeBaseUrl(process.env.URL);

  if (netlifyUrl && process.env.NODE_ENV === "production") {
    return netlifyUrl;
  }

  return process.env.NODE_ENV === "production"
    ? productionBaseUrl
    : configuredUrl || "http://localhost:3000";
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
  index = true,
}) {
  const baseUrl = getBaseUrl();
  const resolvedPath = localizedPathnames?.[locale] ?? pathname;
  const localizedPath = `/${locale}${resolvedPath}`;
  const canonicalUrl = new URL(localizedPath, baseUrl).toString();
  const socialImageUrl = new URL(
    `/${locale}/opengraph-image`,
    baseUrl,
  ).toString();

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: buildLocaleAlternates(pathname, localizedPathnames),
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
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
      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt: `${siteName} daily horoscope`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImageUrl],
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
