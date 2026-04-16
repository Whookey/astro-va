"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getGuideBySlug, getGuidePath } from "@/lib/guide-routes";
import { getLocaleLabel, locales } from "@/lib/i18n";
import { getLocalizedStaticPath, getStaticRouteKeyFromPath } from "@/lib/routes";
import { getToolBySlug, getLocalizedToolPath } from "@/lib/tools";
import { getLocalizedZodiacPath, getZodiacBySlug } from "@/lib/zodiac";

function buildSwitchHref(currentLocale, nextLocale, pathname) {
  const segments = pathname.split("/").filter(Boolean);
  const slug = segments[1];
  const toolSlug = segments[2];

  if (!slug) {
    return `/${nextLocale}`;
  }

  const zodiac = getZodiacBySlug(currentLocale, slug);

  if (zodiac) {
    return getLocalizedZodiacPath(nextLocale, zodiac.key);
  }

  if (["guides", "rehber"].includes(segments[1]) && toolSlug) {
    const guide = getGuideBySlug(currentLocale, toolSlug);

    if (guide) {
      return getGuidePath(nextLocale, guide.key);
    }
  }

  const staticRouteKey = getStaticRouteKeyFromPath(currentLocale, pathname);

  if (staticRouteKey) {
    return `/${nextLocale}${getLocalizedStaticPath(nextLocale, staticRouteKey)}`;
  }

  if (segments[1] === "tools" && toolSlug) {
    const tool = getToolBySlug(currentLocale, toolSlug);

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
      <nav className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-surface-strong p-1 sm:flex-none">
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
                  ? "bg-foreground/90 text-background shadow-sm"
                  : "text-foreground hover:bg-surface"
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
