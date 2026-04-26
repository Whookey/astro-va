export const localizedStaticRoutes = {
  zodiacHub: {
    en: "/zodiac",
    tr: "/burclar",
  },
  dailyHub: {
    en: "/daily-horoscope",
    tr: "/gunluk-burc-yorumlari",
  },
  compatibility: {
    en: "/compatibility",
    tr: "/uyum",
  },
  earlyAccess: {
    en: "/early-access",
    tr: "/erken-erisim",
  },
  privacy: {
    en: "/privacy",
    tr: "/gizlilik",
  },
  terms: {
    en: "/terms",
    tr: "/kullanim-sartlari",
  },
  contact: {
    en: "/contact",
    tr: "/iletisim",
  },
  deepGuide: {
    en: "/deep-guide",
    tr: "/derin-rehber",
  },
};

const legacyStaticRouteAliases = {
  premium: "deepGuide",
  horoscopes: "zodiacHub",
};

export function getLocalizedStaticPath(locale, routeKey) {
  return localizedStaticRoutes[routeKey]?.[locale] || "/";
}

export function getLocalizedRoute(locale, routeKey) {
  return `/${locale}${getLocalizedStaticPath(locale, routeKey)}`;
}

export function getDeepGuidePath(locale) {
  return getLocalizedRoute(locale, "deepGuide");
}

export function getStaticRouteKeyFromPath(locale, pathname = "/") {
  const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}`), "") || "/";
  const matchedRoute = Object.entries(localizedStaticRoutes).find(([, paths]) =>
    Object.values(paths).includes(pathWithoutLocale),
  );

  if (matchedRoute) {
    return matchedRoute[0];
  }

  const alias = pathWithoutLocale.split("/").filter(Boolean)[0];

  return legacyStaticRouteAliases[alias] || null;
}
