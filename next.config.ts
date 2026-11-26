import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a fully static site to `out/`.
 *
 * NEXT_PUBLIC_BASE_PATH is only needed for GitHub Pages project sites
 * (e.g. "/my-repo"). Leave it empty for Vercel or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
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
