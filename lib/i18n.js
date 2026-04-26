import enSite from "@/content/en/site";
import trSite from "@/content/tr/site";
import { repairMojibakeDeep } from "@/lib/mojibake";
import {
  defaultLocale,
  getLocaleLabel,
  isSupportedLocale,
  localeCookieName,
  locales,
  normalizeLocale,
} from "@/lib/locale";

export {
  defaultLocale,
  getLocaleLabel,
  isSupportedLocale,
  localeCookieName,
  locales,
  normalizeLocale,
};

const dictionaries = {
  en: repairMojibakeDeep(enSite),
  tr: repairMojibakeDeep(trSite),
};

export function getDictionary(locale) {
  return dictionaries[locale] || dictionaries[defaultLocale];
}

export function stripLocaleFromPath(pathname = "/") {
  const segments = pathname.split("/");
  const firstSegment = segments[1];

  if (!isSupportedLocale(firstSegment)) {
    return pathname;
  }

  const strippedPath = `/${segments.slice(2).join("/")}`;

  return strippedPath === "/" ? "/" : strippedPath.replace(/\/+$/, "") || "/";
}

export function buildLocalizedPath(locale, pathname = "/") {
  const cleanPath = stripLocaleFromPath(pathname);

  if (cleanPath === "/") {
    return `/${locale}`;
  }

  return `/${locale}${cleanPath}`;
}
