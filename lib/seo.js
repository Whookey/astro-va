import { locales } from "@/lib/i18n";

export const siteName = "Astrova";
export const defaultOgImage = "/images/orion-star-field.jpg";

const productionBaseUrl = "https://astro-va.com";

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

function isLocalBaseUrl(value) {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);
    return ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname);
  } catch {
    return false;
  }
}

export function getBaseUrl() {
  const configuredUrl = normalizeBaseUrl(process.env.NEXT_PUBLIC_APP_URL);

  if (process.env.NODE_ENV === "production") {
    return configuredUrl && !isLocalBaseUrl(configuredUrl)
      ? configuredUrl
      : productionBaseUrl;
  }

  if (configuredUrl) {
    return configuredUrl;
  }

  const netlifyUrl = normalizeBaseUrl(process.env.URL);

  return netlifyUrl || "http://localhost:3000";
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

  const defaultPath = localizedPathnames?.tr ?? canonicalPath;
  languages["x-default"] = `/tr${defaultPath}`;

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
  const socialImageUrl = new URL(defaultOgImage, baseUrl).toString();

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
          alt: `${siteName} constellation image for daily horoscope readings`,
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
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

export function buildWebPageJsonLd({ locale, title, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    inLanguage: locale,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: siteName,
      url: baseUrlForJsonLd(),
    },
    publisher: {
      "@id": `${baseUrlForJsonLd()}/#organization`,
    },
  };
}

function baseUrlForJsonLd() {
  return getBaseUrl();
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

export function buildOrganizationJsonLd() {
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: siteName,
    url: baseUrl,
    logo: new URL(defaultOgImage, baseUrl).toString(),
    sameAs: [],
  };
}

export function buildFaqJsonLd(items = []) {
  const validItems = items.filter((item) => item?.question && item?.answer);

  if (!validItems.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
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
      "@id": `${baseUrlForJsonLd()}/#organization`,
      name: siteName,
    },
  };
}

export function buildWebApplicationJsonLd({ locale, name, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    inLanguage: locale,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@id": `${baseUrlForJsonLd()}/#organization`,
    },
  };
}

export function buildMobileApplicationJsonLd({
  locale,
  name,
  description,
  url,
  operatingSystem = "iOS, Android",
  downloadUrls = [],
}) {
  const validUrls = downloadUrls.filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name,
    description,
    url,
    inLanguage: locale,
    operatingSystem,
    applicationCategory: "GameApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    ...(validUrls.length ? { downloadUrl: validUrls } : {}),
    publisher: {
      "@id": `${baseUrlForJsonLd()}/#organization`,
    },
  };
}
