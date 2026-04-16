import Link from "next/link";

function localizeHref(lang, href) {
  if (!href) {
    return `/${lang}`;
  }

  if (href.startsWith("#")) {
    return href;
  }

  return `/${lang}${href}`;
}

export function ValueLadder({ lang, copy }) {
  if (!copy?.steps?.length) {
    return null;
  }

  const icons = ["☉", "☾", "✦"];

  return (
    <section className="scroll-reveal mt-8 glass-panel p-5 sm:p-7">
      <div className="grid gap-5 lg:grid-cols-[0.76fr_1.24fr]">
        <div>
          <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
          <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {copy.description}
          </p>
        </div>

        <ol className="grid gap-3 md:grid-cols-3">
          {copy.steps.map((step, index) => (
            <li
              key={step.title}
              className="cosmic-card card-hover px-4 py-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase text-accent-strong">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-gold-soft text-lg text-gold"
                >
                  {icons[index] || "✦"}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {step.description}
              </p>
              <Link
                prefetch={false}
                href={localizeHref(lang, step.href)}
                className="focus-ring mt-4 inline-flex min-h-11 items-center rounded-lg text-sm font-bold text-accent-strong underline-offset-4 hover:underline"
              >
                {step.cta}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
