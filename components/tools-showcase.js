import Link from "next/link";

import { getLocalizedToolPath } from "@/lib/tools";

export function ToolsShowcase({ lang, copy, items, compact = false }) {
  const icons = {
    texting: "☄",
    compatibility: "♡",
    "lucky-number": "✦",
  };

  return (
    <section className={compact ? "" : "scroll-reveal mt-8 sm:mt-12"}>
      <div className="mb-6 max-w-2xl">
        <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
        <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          {copy.description}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Link prefetch={false}
            key={item.key}
            href={getLocalizedToolPath(lang, item.key)}
            className="glass-panel card-hover group block h-full p-5 sm:p-6"
            data-analytics-event="tool_card_open"
            data-analytics-label={item.key}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow text-[11px] text-muted">
                  {lang === "tr" ? "Araç" : "Tool"}
                </p>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-gold-soft text-lg text-gold"
                >
                  {icons[item.key] || "✦"}
                </span>
              </div>
              <h3 className="display-font mt-4 text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong">
                {lang === "tr" ? "Sonucu gör" : "View result"}
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  {"->"}
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
