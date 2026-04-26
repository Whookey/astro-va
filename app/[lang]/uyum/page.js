import { notFound } from "next/navigation";

import { buildCompatibilityMetadata, CompatibilityHubPage } from "@/components/compatibility-hub-page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    return {};
  }
  return buildCompatibilityMetadata(lang);
}

export default async function UyumPage({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    notFound();
  }
  return <CompatibilityHubPage lang={lang} />;
}
