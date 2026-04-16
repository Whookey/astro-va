import Link from "next/link";

export function ContextualLinks({
  eyebrow,
  title,
  description,
  items,
  compact = false,
}) {
  const links = items?.filter(Boolean) || [];

  if (!links.length) {
    return null;
  }

  return (
    <section className={`scroll-reveal glass-panel ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}>
      <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="eyebrow">{eyebrow}</p>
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
          {links.map((item) => (
            <Link
              prefetch={false}
              key={`${item.href}-${item.label}`}
              href={item.href}
              className="focus-ring rounded-lg border border-line bg-surface-strong px-4 py-4 transition hover:bg-surface"
              data-analytics-event={item.analyticsEvent}
              data-analytics-label={item.analyticsLabel}
            >
              {item.eyebrow ? (
                <p className="text-xs font-bold uppercase text-accent-strong">
                  {item.eyebrow}
                </p>
              ) : null}
              <h3 className="mt-2 text-base font-bold text-foreground">
                {item.label}
              </h3>
              {item.description ? (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              ) : null}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
