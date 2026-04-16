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

  return (
    <section className="scroll-reveal mt-8 glass-panel p-5 sm:p-7">
      <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="display-font mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {copy.description}
          </p>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2">
          {copy.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-lg border border-line bg-surface-strong px-4 py-4"
            >
              <p className="text-xs font-bold uppercase text-accent-strong">
                {String(index + 1).padStart(2, "0")}
              </p>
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
