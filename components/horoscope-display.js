export function HoroscopeDisplay({ copy, horoscope, fallbackTitle, fallbackDescription }) {
  if (!horoscope?.normalizedContent) {
    return (
      <article className="glass-panel card-hover rounded-[2rem] p-6 sm:p-8">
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
    { key: "love", label: copy.sections.love },
    { key: "career", label: copy.sections.career },
    { key: "money", label: copy.sections.money },
    { key: "surprise", label: copy.sections.surprise },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {sections.map((section) => (
        <article
          key={section.key}
          className="glass-panel card-hover rounded-[1.75rem] p-6"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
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
