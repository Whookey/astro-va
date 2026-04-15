import Link from "next/link";

export function SiteFooter({ lang, copy }) {
  const links =
    lang === "tr"
      ? [
          ["Ana sayfa", `/${lang}`],
          ["Burçlar", `/${lang}/horoscopes`],
          ["AI yorum", `/${lang}/ai-horoscope`],
          ["Hakkında", `/${lang}/about`],
          ["Gizlilik", `/${lang}/privacy`],
          ["İletişim", `/${lang}/contact`],
        ]
      : [
          ["Home", `/${lang}`],
          ["Horoscopes", `/${lang}/horoscopes`],
          ["AI reading", `/${lang}/ai-horoscope`],
          ["About", `/${lang}/about`],
          ["Privacy", `/${lang}/privacy`],
          ["Contact", `/${lang}/contact`],
        ];

  return (
    <footer className="py-6">
      <div className="glass-panel flex flex-col gap-4 rounded-[1.75rem] px-5 py-5 text-sm text-muted">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.note}</p>
          <p className="font-medium text-foreground">{copy.stack}</p>
        </div>

        <nav className="flex flex-wrap gap-2" aria-label="Footer">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="focus-ring rounded-full border border-line bg-surface-strong px-4 py-2 text-sm text-foreground transition hover:bg-surface"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
