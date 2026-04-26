import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/en/premium",
        destination: "/en/deep-guide",
        permanent: true,
      },
      {
        source: "/tr/premium",
        destination: "/tr/derin-rehber",
        permanent: true,
      },
      {
        source: "/en/horoscopes",
        destination: "/en/zodiac",
        permanent: true,
      },
      {
        source: "/tr/horoscopes",
        destination: "/tr/burclar",
        permanent: true,
      },
      {
        source: "/tr/privacy",
        destination: "/tr/gizlilik",
        permanent: true,
      },
      {
        source: "/tr/terms",
        destination: "/tr/kullanim-sartlari",
        permanent: true,
      },
      {
        source: "/tr/contact",
        destination: "/tr/iletisim",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: currentDirectory,
  },
};

export default nextConfig;
