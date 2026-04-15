import { NextResponse } from "next/server";

import {
  defaultLocale,
  isSupportedLocale,
  localeCookieName,
  normalizeLocale,
} from "./lib/locale";

function stripLocaleFromPath(pathname = "/") {
  const segments = pathname.split("/");
  const firstSegment = segments[1];

  if (!isSupportedLocale(firstSegment)) {
    return pathname;
  }

  const strippedPath = `/${segments.slice(2).join("/")}`;
  return strippedPath === "/" ? "/" : strippedPath.replace(/\/+$/, "") || "/";
}

function buildLocalizedPath(locale, pathname = "/") {
  const cleanPath = stripLocaleFromPath(pathname);
  if (cleanPath === "/") {
    return `/${locale}`;
  }
  return `/${locale}${cleanPath}`;
}

function getPreferredLocale(request) {
  const cookieLocale = request.cookies.get(localeCookieName)?.value;
  if (cookieLocale) {
    return normalizeLocale(cookieLocale);
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const preferredLanguage = acceptLanguage
    .split(",")
    .map((entry) => entry.split(";")[0]?.trim())
    .find(Boolean);

  return normalizeLocale(preferredLanguage);
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const pathLocale = pathname.split("/")[1];
  const requestHeaders = new Headers(request.headers);

  if (pathname === "/opengraph-image" || pathname === "/twitter-image") {
    return NextResponse.next();
  }

  if (isSupportedLocale(pathLocale)) {
    requestHeaders.set("x-burc-locale", pathLocale);
    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });

    response.cookies.set(localeCookieName, pathLocale, {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });

    return response;
  }

  const locale = getPreferredLocale(request);
  const redirectUrl = request.nextUrl.clone();

  redirectUrl.pathname = buildLocalizedPath(locale, pathname);
  const response = NextResponse.redirect(redirectUrl);
  response.cookies.set(localeCookieName, locale, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|opengraph-image|twitter-image|.*\\..*).*)"],
};
