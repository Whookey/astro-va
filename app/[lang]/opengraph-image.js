import { ImageResponse } from "next/og";

import { getDictionary, isSupportedLocale } from "@/lib/i18n";

export const alt = "Astro-va daily horoscope";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({ params }) {
  const { lang } = await params;
  const locale = isSupportedLocale(lang) ? lang : "en";
  const copy = getDictionary(locale);
  const title =
    locale === "tr"
      ? "Günlük burç yorumları, AI okumaları ve astroloji araçları"
      : "Daily horoscopes, AI readings, and zodiac tools";

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "linear-gradient(135deg, #070913 0%, #111430 54%, #1b2038 100%)",
          color: "#f7f4ec",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(247,244,236,0.18)",
            borderRadius: 32,
            boxShadow: "0 30px 90px rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            padding: 56,
            width: "100%",
          }}
        >
          <div style={{ color: "#68f2dd", fontSize: 34, fontWeight: 800 }}>
            {copy.header.brand}
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04 }}>
            {title}
          </div>
          <div style={{ color: "rgba(247,244,236,0.72)", fontSize: 30 }}>
            {copy.header.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
