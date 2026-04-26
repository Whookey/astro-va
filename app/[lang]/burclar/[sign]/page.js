import { notFound } from "next/navigation";

import {
  buildZodiacDetailMetadata,
  getZodiacDetailStaticParams,
  ZodiacDetailPage,
} from "@/components/zodiac-detail-page";

export const dynamicParams = false;
export const revalidate = 21600;

export function generateStaticParams() {
  return getZodiacDetailStaticParams().filter(({ lang }) => lang === "tr");
}

export async function generateMetadata({ params }) {
  const { lang, sign } = await params;
  if (lang !== "tr") {
    return {};
  }
  return buildZodiacDetailMetadata(lang, sign);
}

export default async function BurclarSignDetailPage({ params }) {
  const { lang, sign } = await params;
  if (lang !== "tr") {
    notFound();
  }
  const page = await ZodiacDetailPage({ lang, signSlug: sign });

  if (!page) {
    notFound();
  }

  return page;
}
