import { siteUrl } from "@/lib/site";

/** Request checks for /api/chat (server-only). */

/** Largest request body accepted, in bytes (10 messages × 500 chars fits easily). */
export const MAX_BODY_BYTES = 16_384;

/**
 * Client IP. On Vercel, `x-forwarded-for` is set by the platform (a value sent
 * by the client is overwritten), so its first entry is the real client.
 */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Origins allowed to call the API: the site itself (and this deployment's own URLs on Vercel). */
function allowedOrigins(): Set<string> {
  const origins = new Set<string>();
  // siteUrl falls back to localhost when NEXT_PUBLIC_SITE_URL is unset: never trust that on Vercel.
  if (process.env.NEXT_PUBLIC_SITE_URL || !process.env.VERCEL) origins.add(new URL(siteUrl).origin);
  for (const host of [
    process.env.VERCEL_PROJECT_PRODUCTION_URL, // e.g. my-portfolio.vercel.app
    process.env.VERCEL_BRANCH_URL, // preview deployments
    process.env.VERCEL_URL,
  ]) {
    if (host) origins.add(`https://${host}`);
  }
  if (!process.env.VERCEL) {
    // Local development and `npm start`.
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  return origins;
}

/**
 * Browsers always send `Origin` on POST requests, so a missing or foreign
 * origin means the request didn't come from this site's page.
 */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  return origin !== null && allowedOrigins().has(origin);
}

export function isJson(request: Request): boolean {
  const type = request.headers.get("content-type") ?? "";
  return type.split(";")[0].trim().toLowerCase() === "application/json";
}

/** Reads the body as text, refusing anything over MAX_BODY_BYTES. */
export async function readLimitedBody(request: Request): Promise<string | "too-large"> {
  const declared = Number(request.headers.get("content-length"));
  if (declared > MAX_BODY_BYTES) return "too-large";
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return "too-large";
  return text;
}
