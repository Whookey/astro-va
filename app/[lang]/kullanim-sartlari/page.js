import { notFound } from "next/navigation";

import TermsPage, { generateMetadata as generateTermsMetadata } from "../terms/page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    return {};
  }
  return generateTermsMetadata({ params });
}

export default async function KullanimSartlariPage({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    notFound();
  }
  return TermsPage({ params });
}
