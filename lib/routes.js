export const localizedStaticRoutes = {
  deepGuide: {
    en: "/deep-guide",
    tr: "/derin-rehber",
  },
};

const legacyStaticRouteAliases = {
  premium: "deepGuide",
};

export function getLocalizedStaticPath(locale, routeKey) {
  return localizedStaticRoutes[routeKey]?.[locale] || "/";
}

export function getDeepGuidePath(locale) {
  return `/${locale}${getLocalizedStaticPath(locale, "deepGuide")}`;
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

