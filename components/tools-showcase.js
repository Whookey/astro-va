import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { getLocalizedToolPath } from "@/lib/tools";

export function ToolsShowcase({ lang, copy, items }) {
  return (
    <section className="mt-8 sm:mt-12">
      <Reveal className="mb-6 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          {copy.eyebrow}
        </p>
        <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          {copy.description}
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <Reveal
            key={item.key}
            className="h-full"
            delay={index * 90}
            from={index === 0 ? "left" : index === 2 ? "right" : "up"}
          >
            <Link
              href={getLocalizedToolPath(lang, item.key)}
              className="glass-panel card-hover relative block h-full overflow-hidden rounded-[1.75rem] p-6"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-soft blur-2xl" />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-muted">
                  {lang === "tr" ? "Araç" : "Tool"}
                </p>
                <h3 className="display-font mt-4 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground/90">
                  {lang === "tr" ? "Sonucu gör" : "View result"}
                  <span aria-hidden="true" className="text-muted">
                    {"->"}
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
