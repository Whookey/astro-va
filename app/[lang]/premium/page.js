import { permanentRedirect } from "next/navigation";

import { getDeepGuidePath } from "@/lib/routes";

export default async function LegacyPremiumRoute({ params }) {
  const { lang } = await params;

  permanentRedirect(getDeepGuidePath(lang === "tr" ? "tr" : "en"));
}

