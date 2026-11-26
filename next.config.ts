import type { NextConfig } from "next";

/**
 * Standard Next.js server build, deployed on Vercel. (The site was a static
 * export until the AI assistant added an API route, which needs a server.)
 * The home page and metadata files are still prerendered at build time;
 * only /api/chat runs per request.
 */
const isDev = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";

/**
 * Content Security Policy.
 * Inline scripts stay allowed ('unsafe-inline') because the page is prerendered
 * and Next.js embeds inline scripts in it; a nonce-based policy would force
 * every page to render per request (see the Next.js CSP guide). The rest is
 * locked down: same-origin only, no plugins, no framing, no foreign form posts.
 */
const csp = [
  "default-src 'self'",
  // 'unsafe-eval' only in `next dev` (React dev tooling); vercel.live only on preview deployments (Vercel toolbar).
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${isPreview ? " https://vercel.live" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
  `frame-src ${isPreview ? "https://vercel.live" : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Vercel is always HTTPS; locally `npm start` serves plain http.
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // HTTPS only for two years (browsers ignore this header on plain http://localhost).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
