"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { AuthNavItem } from "@/components/auth-nav-item";
import { LanguageSwitcher } from "@/components/language-switcher";

function isActivePath(pathname, lang, href) {
  const localizedHref = `/${lang}${href}`;

  if (href === "/") {
    return pathname === `/${lang}`;
  }

  return pathname === localizedHref || pathname.startsWith(`${localizedHref}/`);
}

export function SiteHeader({ lang, copy, navigation }) {
  const pathname = usePathname();

  return (
    <header className="relative z-40">
      <div className="glass-panel px-4 py-4 sm:px-5">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <Link prefetch={false}
              href={`/${lang}`}
              className="display-font focus-ring inline-flex min-h-11 items-center rounded-lg text-xl font-semibold text-foreground"
            >
              {copy.brand}
            </Link>
            <p className="mt-1 text-sm leading-6 text-muted">{copy.tagline}</p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-end">
            <nav
              className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:items-center sm:overflow-visible sm:pb-0 lg:justify-end"
              aria-label={lang === "tr" ? "Ana navigasyon" : "Main navigation"}
            >
              {navigation.links.map((item) => {
                const active = isActivePath(pathname, lang, item.href);

                return (
                  <Link prefetch={false}
                    key={item.href}
                    href={`/${lang}${item.href}`}
                    aria-current={active ? "page" : undefined}
                    className={`focus-ring min-h-11 shrink-0 rounded-lg border px-3 py-2 text-center text-sm font-semibold transition sm:px-4 ${
                      active
                        ? "border-accent/60 bg-accent-soft text-accent-strong"
                        : "border-line bg-surface-strong text-foreground hover:border-accent/40 hover:bg-surface"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <AuthNavItem lang={lang} />
            </nav>

            <LanguageSwitcher currentLocale={lang} label={copy.languageLabel} />
          </div>
        </div>
      </div>
    </header>
  );
}
