import type { NextConfig } from "next";

/**
 * Standard Next.js server build, deployed on Vercel. (The site was a static
 * export until the AI assistant added an API route, which needs a server.)
 * The home page and metadata files are still prerendered at build time;
 * only /api/chat runs per request.
 */
const nextConfig: NextConfig = {
  // Pre-sized WebP files (scripts/optimize-photo.sh) served through a tiny
  // custom loader: no per-request image processing. Keep these widths in sync
  // with that script so srcset only lists files that exist.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    imageSizes: [192, 384],
    deviceSizes: [640],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
