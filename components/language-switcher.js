"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getGuideBySlug, getGuidePath } from "@/lib/guide-routes";
import { getLocaleLabel, locales } from "@/lib/i18n";
import { getLocalizedStaticPath, getStaticRouteKeyFromPath } from "@/lib/routes";
import { getToolBySlug, getLocalizedToolPath } from "@/lib/tools";
import { getLocalizedZodiacDetailPath, getZodiacBySlug } from "@/lib/zodiac";

function buildSwitchHref(currentLocale, nextLocale, pathname) {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[1];
  const secondSegment = segments[2];

  if (!firstSegment) {
    return `/${nextLocale}`;
  }

  const zodiacSlug =
    firstSegment === "zodiac" ||
    firstSegment === "burclar"
      ? secondSegment
      : firstSegment;
  const zodiac = getZodiacBySlug(currentLocale, zodiacSlug);

  if (zodiac) {
    return firstSegment === "zodiac" || firstSegment === "burclar"
      ? getLocalizedZodiacDetailPath(nextLocale, zodiac.key)
      : getLocalizedZodiacDetailPath(nextLocale, zodiac.key);
  }

  if (["guides", "rehber"].includes(firstSegment) && secondSegment) {
    const guide = getGuideBySlug(currentLocale, secondSegment);

    if (guide) {
      return getGuidePath(nextLocale, guide.key);
    }
  }

  const staticRouteKey = getStaticRouteKeyFromPath(currentLocale, pathname);

  if (staticRouteKey) {
    return `/${nextLocale}${getLocalizedStaticPath(nextLocale, staticRouteKey)}`;
  }

  if (firstSegment === "tools" && secondSegment) {
    const tool = getToolBySlug(currentLocale, secondSegment);

    if (tool) {
      return getLocalizedToolPath(nextLocale, tool.key);
    }
  }

  return `/${nextLocale}/${segments.slice(1).join("/")}`;
}

export function LanguageSwitcher({ currentLocale, label }) {
  const pathname = usePathname();

  function rememberLocale(locale) {
    window.localStorage.setItem("astro-va:preferred-locale", locale);
  }

  return (
    <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start sm:gap-3">
      <span className="shrink-0 text-[11px] font-semibold uppercase text-muted">
        {label}
      </span>
      <nav className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/12 bg-white/5 p-1 sm:flex-none">
        {locales.map((locale) => {
          const isActive = locale === currentLocale;
          const href = buildSwitchHref(currentLocale, locale, pathname);

          return (
            <Link prefetch={false}
              key={locale}
              href={href}
              hrefLang={locale}
              locale={false}
              onClick={() => rememberLocale(locale)}
              className={`focus-ring inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-lg px-3 py-2 text-center text-sm font-semibold transition sm:min-w-[88px] ${
                isActive
                  ? "bg-foreground text-background shadow-sm"
                  : "text-foreground hover:bg-white/10"
              }`}
            >
              {getLocaleLabel(locale)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
