import { notFound, redirect } from "next/navigation";

import { getLocalizedZodiacDetailPath, getZodiacBySlug, getZodiacStaticParams } from "@/lib/zodiac";

export const dynamicParams = false;

export function generateStaticParams() {
  return getZodiacStaticParams();
}

export default async function LegacyZodiacRedirectPage({ params }) {
  const { lang, slug } = await params;
  const zodiac = getZodiacBySlug(lang, slug);

  if (!zodiac) {
    notFound();
  }

  redirect(getLocalizedZodiacDetailPath(lang, zodiac.key));
}
