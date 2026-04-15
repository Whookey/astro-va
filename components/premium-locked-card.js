import Link from "next/link";

export function PremiumLockedCard({ lang, copy }) {
  return (
    <aside className="glass-panel card-hover rounded-[2rem] p-6 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
        Premium
      </p>
      <h3 className="display-font mt-4 text-2xl font-semibold text-foreground">
        {copy.premiumTitle || copy.lockedTitle}
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
        {copy.premiumDescription || copy.lockedDescription}
      </p>
      <Link
        href={`/${lang}/premium`}
        className="button-secondary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
      >
        {copy.premiumCta || copy.cta}
      </Link>
    </aside>
  );
}
