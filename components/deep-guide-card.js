import Link from "next/link";

import { getDeepGuidePath } from "@/lib/routes";

export function DeepGuideCard({ lang, copy }) {
  return (
    <aside className="glass-panel card-hover p-6 sm:p-8">
      <p className="eyebrow cosmic-kicker">{lang === "tr" ? "Derin rehber" : "Deep guide"}</p>
      <h3 className="display-font mt-4 text-2xl font-semibold text-foreground">
        {copy.premiumTitle || copy.lockedTitle}
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
        {copy.premiumDescription || copy.lockedDescription}
      </p>
      <Link
        prefetch={false}
        href={getDeepGuidePath(lang)}
        className="button-secondary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
      >
        {copy.premiumCta || copy.cta}
      </Link>
    </aside>
  );
}
