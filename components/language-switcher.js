"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getLocaleLabel, locales } from "@/lib/i18n";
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
      <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <nav className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface-strong p-1 shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] sm:flex-none">
        {locales.map((locale) => {
          const isActive = locale === currentLocale;
          const href = buildSwitchHref(currentLocale, locale, pathname);

          return (
            <Link
              key={locale}
              href={href}
              hrefLang={locale}
              locale={false}
              onClick={() => rememberLocale(locale)}
              className={`focus-ring min-w-0 flex-1 rounded-full px-3 py-2 text-center text-sm font-semibold transition sm:min-w-[88px] ${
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
