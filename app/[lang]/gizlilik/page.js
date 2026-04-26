import { notFound } from "next/navigation";

import PrivacyPage, { generateMetadata as generatePrivacyMetadata } from "../privacy/page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    return {};
  }
  return generatePrivacyMetadata({ params });
}

export default async function GizlilikPage({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    notFound();
  }
  return PrivacyPage({ params });
}
