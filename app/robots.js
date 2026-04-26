import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots() {
  const baseUrl = getBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/en/login",
          "/tr/login",
          "/en/profile",
          "/tr/profile",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
