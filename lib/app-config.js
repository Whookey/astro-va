import { getBaseUrl } from "@/lib/seo";

function readEnvValue(key) {
  const value = process.env[key];
  return typeof value === "string" ? value.trim() : "";
}

function normalizeUrl(value) {
  if (!value) {
    return "";
  }

  try {
    return new URL(value).toString();
  } catch {
    return "";
  }
}

export function getStoreLinks() {
  const appStoreUrl = normalizeUrl(readEnvValue("NEXT_PUBLIC_APP_STORE_URL"));
  const googlePlayUrl = normalizeUrl(readEnvValue("NEXT_PUBLIC_GOOGLE_PLAY_URL"));

  return {
    appStoreUrl,
    googlePlayUrl,
    hasStoreLinks: Boolean(appStoreUrl || googlePlayUrl),
  };
}

export function getPrimaryConversionMode() {
  return getStoreLinks().hasStoreLinks ? "download" : "early-access";
}

export function getPrimaryCtaHref(locale) {
  return `/${locale}/${locale === "tr" ? "erken-erisim" : "early-access"}`;
}

export function getSupportEmail() {
  return readEnvValue("NEXT_PUBLIC_SUPPORT_EMAIL") || "hello@astro-va.com";
}

export function getPublicSiteConfig() {
  return {
    name: "Astrova",
    domain: getBaseUrl(),
    supportEmail: getSupportEmail(),
    ...getStoreLinks(),
  };
}
