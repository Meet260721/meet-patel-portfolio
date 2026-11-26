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
  // Static export has no image server: next/image uses pre-sized files
  // (scripts/optimize-photo.sh) through a custom loader. Keep these widths in
  // sync with that script so srcset only lists files that exist.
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
