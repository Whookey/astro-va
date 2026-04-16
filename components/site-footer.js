import Link from "next/link";

import { getGuidePath } from "@/lib/guide-routes";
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
  const guideLinks =
    lang === "tr"
      ? [
          ["Haftalık burç yorumları", getGuidePath(lang, "weeklyHoroscopes")],
          ["Aylık burç yorumları", getGuidePath(lang, "monthlyHoroscopes")],
          ["Burç özellikleri", getGuidePath(lang, "zodiacTraits")],
          ["Burç uyumu", getGuidePath(lang, "zodiacCompatibility")],
        ]
      : [
          ["Weekly horoscopes", getGuidePath(lang, "weeklyHoroscopes")],
          ["Monthly horoscopes", getGuidePath(lang, "monthlyHoroscopes")],
          ["Zodiac sign traits", getGuidePath(lang, "zodiacTraits")],
          ["Zodiac compatibility", getGuidePath(lang, "zodiacCompatibility")],
        ];

  return (
    <footer className="py-6">
      <div className="glass-panel grid gap-5 px-5 py-5 text-sm text-muted lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="display-font text-lg font-semibold text-foreground">{copy.note}</p>
          <p className="mt-2">{copy.stack}</p>
          <p className="mt-4 text-xs">
            © {new Date().getFullYear()} Astro-va. {lang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
          </p>
          {copy.trust?.length ? (
            <div className="mt-4 grid gap-2">
              {copy.trust.map((item) => (
                <p key={item} className="border-l border-gold/30 pl-3 text-xs leading-5 text-muted">
                  {item}
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <nav className="grid gap-2" aria-label={lang === "tr" ? "Alt menü" : "Footer"}>
            {mainLinks.map(([label, href]) => (
              <Link prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-white/10 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>
          <nav className="grid content-start gap-2" aria-label={lang === "tr" ? "Rehberler" : "Guides"}>
            {guideLinks.map(([label, href]) => (
              <Link prefetch={false}
                key={href}
                href={href}
                className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-white/10 hover:text-gold"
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
                className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-white/10 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>
          <nav className="grid content-start gap-2" aria-label={copy.languageLabel}>
            <Link prefetch={false} href="/tr" hrefLang="tr" className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-white/10 hover:text-gold">
              Türkçe
            </Link>
            <Link prefetch={false} href="/en" hrefLang="en" className="focus-ring inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-foreground transition hover:bg-white/10 hover:text-gold">
              English
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
