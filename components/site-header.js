"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/language-switcher";

function isActivePath(pathname, lang, href) {
  const localizedHref = href === "/" ? `/${lang}` : `/${lang}${href}`;

  if (href === "/") {
    return pathname === `/${lang}`;
  }

  return pathname === localizedHref || pathname.startsWith(`${localizedHref}/`);
}

export function SiteHeader({ lang, copy, navigation }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40">
      <div className="glass-panel border-white/12 px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.32)]">
        <div className="flex items-center justify-between gap-3">
          <Link
            prefetch={false}
            href={`/${lang}`}
            className="focus-ring inline-flex min-h-11 items-center gap-3 rounded-2xl"
          >
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-gold/40 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_55%),linear-gradient(135deg,rgba(120,90,255,0.34),rgba(242,200,111,0.24))] text-gold shadow-[0_0_28px_rgba(242,200,111,0.18)]">
              ✦
            </span>
            <span className="min-w-0">
              <span className="display-font block text-lg font-semibold text-foreground">
                {copy.brand}
              </span>
              <span className="hidden text-xs leading-5 text-muted sm:block">
                {copy.tagline}
              </span>
            </span>
          </Link>

          <button
            type="button"
            className="focus-ring inline-flex min-h-11 items-center rounded-2xl border border-white/12 bg-white/5 px-4 text-sm font-semibold text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {copy.menuLabel}
          </button>

          <div className="hidden items-center gap-4 lg:flex">
            <nav aria-label={lang === "tr" ? "Ana navigasyon" : "Main navigation"}>
              <ul className="flex items-center gap-2">
                {navigation.links.map((item) => {
                  const active = isActivePath(pathname, lang, item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        prefetch={false}
                        href={item.href === "/" ? `/${lang}` : `/${lang}${item.href}`}
                        aria-current={active ? "page" : undefined}
                        className={`focus-ring inline-flex min-h-11 items-center rounded-2xl px-4 text-sm font-semibold transition ${
                          active
                            ? "bg-gold-soft text-gold"
                            : "text-foreground hover:bg-white/8 hover:text-gold"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <LanguageSwitcher currentLocale={lang} label={copy.languageLabel} />
          </div>
        </div>

        <div
          id="site-nav"
          className={`${open ? "grid" : "hidden"} gap-4 pt-4 lg:hidden`}
        >
          <nav aria-label={lang === "tr" ? "Mobil navigasyon" : "Mobile navigation"}>
            <ul className="grid gap-2">
              {navigation.links.map((item) => {
                const active = isActivePath(pathname, lang, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      prefetch={false}
                      href={item.href === "/" ? `/${lang}` : `/${lang}${item.href}`}
                      aria-current={active ? "page" : undefined}
                      className={`focus-ring flex min-h-11 items-center rounded-2xl px-4 text-sm font-semibold transition ${
                        active
                          ? "bg-gold-soft text-gold"
                          : "bg-white/5 text-foreground hover:bg-white/10"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <LanguageSwitcher currentLocale={lang} label={copy.languageLabel} />
        </div>
      </div>
    </header>
  );
}
