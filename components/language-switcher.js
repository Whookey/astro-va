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

  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <nav className="flex items-center gap-2 rounded-full border border-line bg-surface-strong p-1 shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]">
        {locales.map((locale) => {
          const isActive = locale === currentLocale;
          const href = buildSwitchHref(currentLocale, locale, pathname);

          return (
            <Link
              key={locale}
              href={href}
              hrefLang={locale}
              locale={false}
              className={`focus-ring min-w-[88px] rounded-full px-3 py-2 text-center text-sm font-semibold transition ${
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
