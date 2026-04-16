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
    ];
  },
  turbopack: {
    root: currentDirectory,
  },
};

export default nextConfig;
