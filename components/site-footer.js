import Link from "next/link";

export function SiteFooter({ lang, copy }) {
  const mainLinks =
    lang === "tr"
      ? [
          ["Ana sayfa", `/${lang}`],
          ["BurÃ§lar", `/${lang}/horoscopes`],
          ["KiÅŸisel yorum", `/${lang}/ai-horoscope`],
          ["Derin rehber", `/${lang}/premium`],
          ["Ä°letiÅŸim", `/${lang}/contact`],
        ]
      : [
          ["Home", `/${lang}`],
          ["Horoscopes", `/${lang}/horoscopes`],
          ["Personal reading", `/${lang}/ai-horoscope`],
          ["Deep guide", `/${lang}/premium`],
          ["Contact", `/${lang}/contact`],
        ];
  const legalLinks =
    lang === "tr"
      ? [
          ["Gizlilik", `/${lang}/privacy`],
          ["KullanÄ±m ÅŸartlarÄ±", `/${lang}/terms`],
          ["Sorumluluk reddi", `/${lang}/disclaimer`],
        ]
      : [
          ["Privacy", `/${lang}/privacy`],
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
            Â© {new Date().getFullYear()} Astro-va. {lang === "tr" ? "TÃ¼m haklarÄ± saklÄ±dÄ±r." : "All rights reserved."}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <nav className="grid gap-2" aria-label={lang === "tr" ? "Alt menÃ¼" : "Footer"}>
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
              TÃ¼rkÃ§e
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
