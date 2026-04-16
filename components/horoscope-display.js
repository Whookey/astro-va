export function HoroscopeDisplay({ copy, horoscope, fallbackTitle, fallbackDescription }) {
  if (!horoscope?.normalizedContent) {
    return (
      <article className="glass-panel card-hover p-6 sm:p-8">
        <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
          {fallbackTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          {fallbackDescription}
        </p>
      </article>
    );
  }

  const sections = [
    { key: "overview", label: copy.sections.overview, featured: true },
    { key: "love", label: copy.sections.love },
    { key: "career", label: copy.sections.career },
    { key: "money", label: copy.sections.money },
    { key: "wellness", label: copy.sections.wellness },
    { key: "surprise", label: copy.sections.surprise },
    { key: "action", label: copy.sections.action },
    { key: "avoid", label: copy.sections.avoid },
  ].filter((section) => horoscope.normalizedContent[section.key]);

  if (!sections.length) {
    return (
      <article className="glass-panel card-hover p-6 sm:p-8">
        <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
          {fallbackTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          {fallbackDescription}
        </p>
      </article>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {sections.map((section) => (
        <article
          key={section.key}
          className={`reading-card glass-panel card-hover p-6 ${
            section.featured ? "md:col-span-2" : ""
          }`.trim()}
        >
          <p className="eyebrow cosmic-kicker">
            {section.label}
          </p>
          <p className="mt-4 text-sm leading-7 text-foreground sm:text-base">
            {horoscope.normalizedContent[section.key]}
          </p>
        </article>
      ))}
    </div>
  );
}
