import Link from "next/link";

import { LanguageSwitcher } from "@/components/language-switcher";

export function SiteHeader({ lang, copy, navigation, user = null }) {
  return (
    <header className="relative z-40">
      <div className="glass-panel relative overflow-hidden rounded-[1.5rem] px-4 py-4 sm:rounded-[1.9rem] sm:px-5">
        <div className="pointer-events-none float-orb absolute -left-10 -top-14 h-40 w-40 rounded-full bg-accent/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full bg-gold-soft blur-3xl" />

        <div className="relative z-10 flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4 lg:min-w-[340px]">
            <div className="min-w-0">
              <Link
                href={`/${lang}`}
                className="display-font text-xl font-semibold tracking-tight text-foreground"
              >
                {copy.brand}
              </Link>
              <p className="mt-1 text-sm leading-6 text-muted">{copy.tagline}</p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-end lg:gap-4">
            <nav
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
              aria-label={lang === "tr" ? "Ana navigasyon" : "Main navigation"}
            >
              {navigation.links.map((item) => (
                <Link
                  key={item.href}
                  href={`/${lang}${item.href}`}
                  className="focus-ring min-w-0 rounded-full border border-line bg-surface-strong px-3 py-2 text-center text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-surface sm:px-4"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
              {user ? (
                <div className="flex min-w-0 flex-col gap-2 rounded-[1rem] border border-line bg-surface-strong px-3 py-3 sm:flex-row sm:items-center">
                  <Link
                    href={`/${lang}/profile`}
                    className="focus-ring max-w-full truncate rounded-md text-sm font-semibold text-foreground underline decoration-line/60 underline-offset-4 transition hover:decoration-accent/60 sm:max-w-[220px]"
                    title={`${copy.signedInAs}: ${user.email}`}
                  >
                    {user.email}
                  </Link>
                  <form action="/api/auth/logout" method="post">
                    <button
                      type="submit"
                      className="focus-ring w-full rounded-full border border-line bg-background/30 px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-surface sm:w-auto"
                    >
                      {copy.logout}
                    </button>
                  </form>
                </div>
              ) : (
                <Link
                  href={`/${lang}/login`}
                  className="button-primary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {copy.login}
                </Link>
              )}

              <LanguageSwitcher currentLocale={lang} label={copy.languageLabel} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
