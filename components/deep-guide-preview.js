import Link from "next/link";

import { getDeepGuidePath } from "@/lib/routes";

export function DeepGuidePreview({ lang, sectionCopy, guideCopy, compact = false }) {
  return (
    <section className={`${compact ? "" : "scroll-reveal mt-8 lg:mt-12"} grid gap-5 lg:grid-cols-[1.05fr_0.95fr]`}>
      <article className="glass-panel card-hover h-full p-5 sm:p-8">
        <p className="eyebrow">{sectionCopy.eyebrow}</p>
        <h2 className="display-font mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
          {sectionCopy.title}
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          {sectionCopy.description}
        </p>
        <Link
          prefetch={false}
          href={getDeepGuidePath(lang)}
          className="button-primary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
          data-analytics-event="deep_guide_open"
          data-analytics-label={sectionCopy.cta}
        >
          {sectionCopy.cta}
        </Link>
      </article>

      <article className="glass-panel h-full p-5 sm:p-8">
        <p className="eyebrow text-gold">{guideCopy.lockedTitle}</p>
        <p className="mt-3 text-sm leading-7 text-muted">
          {guideCopy.lockedDescription}
        </p>
        <div className="mt-5 grid gap-3">
          {guideCopy.bullets.map((bullet) => (
            <div
              key={bullet}
              className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm text-foreground"
            >
              {bullet}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

