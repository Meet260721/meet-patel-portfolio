/**
 * Public URL of the deployed site, used for canonical links, Open Graph and
 * the sitemap. Set NEXT_PUBLIC_SITE_URL on Vercel (see .env.example).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

/** Path to a file in public/. (Kept as a helper so asset paths stay in one place.) */
export const asset = (path: string) => path;
