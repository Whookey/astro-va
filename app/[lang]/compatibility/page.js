import { notFound } from "next/navigation";

import { buildCompatibilityMetadata, CompatibilityHubPage } from "@/components/compatibility-hub-page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    return {};
  }
  return buildCompatibilityMetadata(lang);
}

export default async function CompatibilityPage({ params }) {
  const { lang } = await params;
  if (lang !== "en") {
    notFound();
  }
  return <CompatibilityHubPage lang={lang} />;
}
