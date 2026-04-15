import Link from "next/link";

export function PremiumPreview({ lang, sectionCopy, premiumCopy }) {
  return (
    <section className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[1.05fr_0.95fr]">
      <article className="glass-panel card-hover h-full rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          {sectionCopy.eyebrow}
        </p>
        <h2 className="display-font mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
          {sectionCopy.title}
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          {sectionCopy.description}
        </p>
        <Link
          href={`/${lang}/premium`}
          className="button-primary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
        >
          {sectionCopy.cta}
        </Link>
      </article>

      <article className="glass-panel card-hover h-full rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
        <div className="rounded-[1.4rem] border border-line bg-black/70 p-5 text-stone-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:rounded-[1.7rem] sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            {premiumCopy.lockedTitle}
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-300">
            {premiumCopy.lockedDescription}
          </p>
          <div className="mt-5 grid gap-3">
            {premiumCopy.bullets.map((bullet) => (
              <div
                key={bullet}
                className="rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                {bullet}
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
