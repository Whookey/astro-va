import Link from "next/link";

import { getGuideCopy, getGuidePath } from "@/lib/guide-pages";

const defaultGuideKeys = [
  "weeklyHoroscopes",
  "monthlyHoroscopes",
  "zodiacTraits",
  "zodiacCompatibility",
];

export function GuideLinks({
  lang,
  title,
  description,
  keys = defaultGuideKeys,
  compact = false,
}) {
  const guides = keys
    .map((key) => getGuideCopy(key, lang))
    .filter(Boolean);

  if (!guides.length) {
    return null;
  }

  return (
    <section className={`scroll-reveal glass-panel ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">{lang === "tr" ? "Rehberler" : "Guides"}</p>
          <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {guides.map((guide) => (
            <Link
              prefetch={false}
              key={guide.key}
              href={getGuidePath(lang, guide.key)}
              className="focus-ring rounded-lg border border-line bg-surface-strong px-4 py-4 transition hover:bg-surface"
            >
              <p className="text-xs font-bold uppercase text-accent-strong">
                {guide.eyebrow}
              </p>
              <h3 className="mt-2 text-base font-bold text-foreground">
                {guide.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
