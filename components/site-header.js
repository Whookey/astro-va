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
    <header className="sticky top-3 z-40">
      <div className="glass-panel border-white/15 px-3 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.28)] sm:px-4">
        <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link prefetch={false}
              href={`/${lang}`}
              className="display-font focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg text-xl font-semibold text-foreground"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gold/40 bg-gold-soft text-lg text-gold shadow-[0_0_24px_rgba(242,200,111,0.16)]"
              >
                ✦
              </span>
              <span>{copy.brand}</span>
            </Link>
            <p className="hidden max-w-[220px] text-xs leading-5 text-muted sm:block">
              {copy.tagline}
            </p>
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
                        ? "border-gold/50 bg-gold-soft text-gold"
                        : "border-white/12 bg-white/5 text-foreground hover:border-accent/40 hover:bg-white/10 hover:text-accent-strong"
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
