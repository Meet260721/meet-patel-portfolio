import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Persistent rate limits for /api/chat (server-only).
 *
 * - Per visitor: 10 messages per minute and 50 per day.
 * - Global: CHAT_GLOBAL_DAILY_LIMIT messages per day for the whole site
 *   (default 500), a hard ceiling on API spend.
 *
 * Stored in Upstash Redis (env: UPSTASH_REDIS_REST_URL / _TOKEN, or the
 * KV_REST_API_URL / _TOKEN names that Vercel's Upstash integration sets).
 * Visitor IPs are hashed before they are used as keys.
 *
 * Without Redis credentials: on Vercel the chat refuses to run ("fail closed")
 * so it can never run uncapped; locally an in-memory limiter is used instead.
 */

export const LIMITS = {
  perMinute: 10,
  perDay: 50,
  globalPerDay: Number(process.env.CHAT_GLOBAL_DAILY_LIMIT) || 500,
} as const;

export type LimitResult =
  | { ok: true }
  | { ok: false; reason: "minute" | "day" | "global"; retryAfterSeconds: number }
  | { ok: false; reason: "unavailable" };

interface Limiter {
  check(ip: string): Promise<LimitResult>;
}

/** Hash the IP so raw addresses are never stored. */
function visitorKey(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT ?? "portfolio-chat";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

const secondsUntil = (resetMs: number) => Math.max(1, Math.ceil((resetMs - Date.now()) / 1000));

/* ---------------- Upstash Redis (production) ---------------- */

function upstashLimiter(url: string, token: string): Limiter {
  const redis = new Redis({ url, token });
  const common = { redis, analytics: false, timeout: 2_000 } as const;
  const minute = new Ratelimit({ ...common, prefix: "chat:min", limiter: Ratelimit.slidingWindow(LIMITS.perMinute, "1 m") });
  const day = new Ratelimit({ ...common, prefix: "chat:day", limiter: Ratelimit.fixedWindow(LIMITS.perDay, "1 d") });
  const global = new Ratelimit({ ...common, prefix: "chat:global", limiter: Ratelimit.fixedWindow(LIMITS.globalPerDay, "1 d") });

  return {
    async check(ip) {
      const key = visitorKey(ip);
      const m = await minute.limit(key);
      if (!m.success) return { ok: false, reason: "minute", retryAfterSeconds: secondsUntil(m.reset) };
      const d = await day.limit(key);
      if (!d.success) return { ok: false, reason: "day", retryAfterSeconds: secondsUntil(d.reset) };
      const g = await global.limit("all");
      if (!g.success) return { ok: false, reason: "global", retryAfterSeconds: secondsUntil(g.reset) };
      return { ok: true };
    },
  };
}

/* ---------------- In-memory (local development only) ---------------- */

function memoryLimiter(): Limiter {
  const hits = new Map<string, number[]>();
  const MIN = 60_000;
  const DAY = 86_400_000;

  function take(key: string, limit: number, windowMs: number): number | null {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) return Math.ceil((recent[0] + windowMs - now) / 1000);
    recent.push(now);
    hits.set(key, recent);
    return null;
  }

  return {
    async check(ip) {
      const key = visitorKey(ip);
      let wait = take(`min:${key}`, LIMITS.perMinute, MIN);
      if (wait !== null) return { ok: false, reason: "minute", retryAfterSeconds: wait };
      wait = take(`day:${key}`, LIMITS.perDay, DAY);
      if (wait !== null) return { ok: false, reason: "day", retryAfterSeconds: wait };
      wait = take("global", LIMITS.globalPerDay, DAY);
      if (wait !== null) return { ok: false, reason: "global", retryAfterSeconds: wait };
      return { ok: true };
    },
  };
}

/* ---------------- Selection ---------------- */

let limiter: Limiter | null = null;

export function getLimiter(): Limiter {
  if (limiter) return limiter;
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

  if (url && token) {
    limiter = upstashLimiter(url, token);
  } else if (process.env.VERCEL) {
    // Deployed without a rate-limit store: refuse rather than run uncapped.
    console.error("[chat] rate-limit store not configured; chat disabled");
    limiter = { check: async () => ({ ok: false, reason: "unavailable" }) };
  } else {
    console.warn("[chat] no Upstash credentials: using in-memory rate limits (local only)");
    limiter = memoryLimiter();
  }
  return limiter;
}
