import Link from "next/link";

import { getLocalizedRoute } from "@/lib/routes";

export function SiteFooter({ lang, copy }) {
  const productLinks =
    lang === "tr"
      ? [
          ["Astrova", `/${lang}`],
          ["Günlük Burçlar", `/${lang}/gunluk-burc-yorumlari`],
          ["Burçlar", `/${lang}/burclar`],
          ["Uyum", `/${lang}/uyum`],
          ["Erken Erişim", `/${lang}/erken-erisim`],
        ]
      : [
          ["Astrova", `/${lang}`],
          ["Daily Horoscope", `/${lang}/daily-horoscope`],
          ["Zodiac Signs", `/${lang}/zodiac`],
          ["Compatibility", `/${lang}/compatibility`],
          ["Early Access", `/${lang}/early-access`],
        ];

  const legalLinks =
    lang === "tr"
      ? [
          ["Gizlilik", getLocalizedRoute(lang, "privacy")],
          ["Kullanım Şartları", getLocalizedRoute(lang, "terms")],
          ["İletişim", getLocalizedRoute(lang, "contact")],
        ]
      : [
          ["Privacy", getLocalizedRoute(lang, "privacy")],
          ["Terms", getLocalizedRoute(lang, "terms")],
          ["Contact", getLocalizedRoute(lang, "contact")],
        ];

  return (
    <footer className="py-8">
      <div className="glass-panel grid gap-8 px-6 py-7 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="display-font text-2xl font-semibold text-foreground">{copy.note}</p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{copy.stack}</p>
          <div className="mt-5 grid gap-2">
            {copy.trust.map((item) => (
              <p key={item} className="border-l border-gold/30 pl-3 text-xs leading-6 text-muted">
                {item}
              </p>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">
            © {new Date().getFullYear()} Astrova. {lang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <nav className="grid content-start gap-2" aria-label={lang === "tr" ? "Ürün" : "Product"}>
            {productLinks.map(([label, href]) => (
              <Link
                prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-2xl px-3 text-sm text-foreground transition hover:bg-white/8 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>

          <nav className="grid content-start gap-2" aria-label={copy.legalLabel}>
            {legalLinks.map(([label, href]) => (
              <Link
                prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-2xl px-3 text-sm text-foreground transition hover:bg-white/8 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>

          <nav className="grid content-start gap-2" aria-label={copy.languageLabel}>
            <Link
              prefetch={false}
              href="/tr"
              hrefLang="tr"
              className="focus-ring inline-flex min-h-11 items-center rounded-2xl px-3 text-sm text-foreground transition hover:bg-white/8 hover:text-gold"
            >
              Türkçe
            </Link>
            <Link
              prefetch={false}
              href="/en"
              hrefLang="en"
              className="focus-ring inline-flex min-h-11 items-center rounded-2xl px-3 text-sm text-foreground transition hover:bg-white/8 hover:text-gold"
            >
              English
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
