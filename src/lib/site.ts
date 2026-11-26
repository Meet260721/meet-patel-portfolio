/**
 * Public URL of the deployed site, used for canonical links, Open Graph and
 * the sitemap. Set NEXT_PUBLIC_SITE_URL at build time (see .env.example).
 * For a GitHub Pages project site include the repo path,
 * e.g. "https://user.github.io/my-repo".
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

/** Base path for GitHub Pages project sites ("" everywhere else). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a public/ asset path with the base path. */
export const asset = (path: string) => `${basePath}${path}`;
