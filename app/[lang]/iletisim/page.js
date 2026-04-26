import { notFound } from "next/navigation";

import ContactPage, { generateMetadata as generateContactMetadata } from "../contact/page";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    return {};
  }
  return generateContactMetadata({ params });
}

export default async function IletisimPage({ params }) {
  const { lang } = await params;
  if (lang !== "tr") {
    notFound();
  }
  return ContactPage({ params });
}
