export const locales = ["en", "tr"];
export const defaultLocale = "en";
export const localeCookieName = "preferred-locale";

export function isSupportedLocale(locale) {
  return locales.includes(locale);
}

export function normalizeLocale(locale) {
  if (!locale) {
    return defaultLocale;
  }

  const lowercasedLocale = locale.toLowerCase();

  if (lowercasedLocale.startsWith("tr")) {
    return "tr";
  }

  if (lowercasedLocale.startsWith("en")) {
    return "en";
  }

  return defaultLocale;
}

export function getLocaleLabel(locale) {
  return locale === "tr" ? "Türkçe" : "English";
}

