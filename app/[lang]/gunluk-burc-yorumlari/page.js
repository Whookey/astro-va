import { notFound } from "next/navigation";

import { buildHubMetadata, ZodiacHubPage } from "@/components/zodiac-hub-page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    return {};
  }
  return buildHubMetadata(lang, "daily");
}

export default async function GunlukBurcYorumlariPage({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    notFound();
  }
  return <ZodiacHubPage lang={lang} mode="daily" />;
}
