import { notFound } from "next/navigation";

import { buildHubMetadata, ZodiacHubPage } from "@/components/zodiac-hub-page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    return {};
  }
  return buildHubMetadata(lang, "daily");
}

export default async function DailyHoroscopePage({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    notFound();
  }
  return <ZodiacHubPage lang={lang} mode="daily" />;
}
