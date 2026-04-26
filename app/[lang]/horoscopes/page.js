import { redirect } from "next/navigation";

import { getLocalizedRoute } from "@/lib/routes";

export default async function LegacyHoroscopesPage({ params }) {
  const { lang } = await params;
  redirect(getLocalizedRoute(lang, "zodiacHub"));
}
