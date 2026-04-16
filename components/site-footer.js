import Link from "next/link";

import { getDeepGuidePath } from "@/lib/routes";
import { getLocalizedToolPath } from "@/lib/tools";

export function SiteFooter({ lang, copy }) {
  const mainLinks =
    lang === "tr"
      ? [
          ["Ana sayfa", `/${lang}`],
          ["Burçlar", `/${lang}/horoscopes`],
          ["Kişisel yorum", `/${lang}/ai-horoscope`],
          ["Hesabım", `/${lang}/profile`],
          ["Derin rehber", getDeepGuidePath(lang)],
          ["Aşk uyumu", getLocalizedToolPath(lang, "compatibility")],
          ["İletişim", `/${lang}/contact`],
        ]
      : [
          ["Home", `/${lang}`],
          ["Horoscopes", `/${lang}/horoscopes`],
          ["Personal reading", `/${lang}/ai-horoscope`],
          ["My profile", `/${lang}/profile`],
          ["Deep guide", getDeepGuidePath(lang)],
          ["Love compatibility", getLocalizedToolPath(lang, "compatibility")],
          ["Contact", `/${lang}/contact`],
        ];
  const legalLinks =
    lang === "tr"
      ? [
          ["Gizlilik", `/${lang}/privacy`],
          ["Çerezler", `/${lang}/cookies`],
          ["Kullanım şartları", `/${lang}/terms`],
          ["Sorumluluk reddi", `/${lang}/disclaimer`],
        ]
      : [
          ["Privacy", `/${lang}/privacy`],
          ["Cookies", `/${lang}/cookies`],
          ["Terms", `/${lang}/terms`],
          ["Disclaimer", `/${lang}/disclaimer`],
        ];

  return (
    <footer className="py-6">
      <div className="glass-panel grid gap-5 px-5 py-5 text-sm text-muted lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-semibold text-foreground">{copy.note}</p>
          <p className="mt-2">{copy.stack}</p>
          <p className="mt-4 text-xs">
            © {new Date().getFullYear()} Astro-va. {lang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
          </p>
          {copy.trust?.length ? (
            <div className="mt-4 grid gap-2">
              {copy.trust.map((item) => (
                <p key={item} className="text-xs leading-5 text-muted">
                  {item}
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <nav className="grid gap-2" aria-label={lang === "tr" ? "Alt menü" : "Footer"}>
            {mainLinks.map(([label, href]) => (
              <Link prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-surface-strong"
              >
                {label}
              </Link>
            ))}
          </nav>
          <nav className="grid gap-2" aria-label={copy.legalLabel}>
            {legalLinks.map(([label, href]) => (
              <Link prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-surface-strong"
              >
                {label}
              </Link>
            ))}
          </nav>
          <nav className="grid content-start gap-2" aria-label={copy.languageLabel}>
            <Link prefetch={false} href="/tr" hrefLang="tr" className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-surface-strong">
              Türkçe
            </Link>
            <Link prefetch={false} href="/en" hrefLang="en" className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-surface-strong">
              English
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
