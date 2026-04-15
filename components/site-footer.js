import Link from "next/link";

import { getLocalizedToolPath } from "@/lib/tools";

export function SiteFooter({ lang, copy }) {
  const aiLabel = lang === "tr" ? "AI Burç" : "AI Horoscope";
  const toolsLabel = lang === "tr" ? "Araçlar" : "Tools";
  const premiumLabel = "Premium";

  return (
    <footer className="py-6">
      <div className="glass-panel flex flex-col gap-4 rounded-[1.75rem] px-5 py-5 text-sm text-muted">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.note}</p>
          <p className="font-medium text-foreground">{copy.stack}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/${lang}/ai-horoscope`}
            className="focus-ring rounded-full border border-line bg-surface-strong px-4 py-2 text-sm text-foreground transition hover:bg-surface"
          >
            {aiLabel}
          </Link>
          <Link
            href={getLocalizedToolPath(lang, "compatibility")}
            className="focus-ring rounded-full border border-line bg-surface-strong px-4 py-2 text-sm text-foreground transition hover:bg-surface"
          >
            {toolsLabel}
          </Link>
          <Link
            href={`/${lang}/premium`}
            className="focus-ring rounded-full border border-line bg-surface-strong px-4 py-2 text-sm text-foreground transition hover:bg-surface"
          >
            {premiumLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}

