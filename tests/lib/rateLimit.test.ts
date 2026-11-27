// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

/** Fresh module per test: the limiter is a cached singleton chosen from env vars. */
async function freshLimiter() {
  vi.resetModules();
  return import("@/lib/security/rateLimit");
}

describe("rate limits", () => {
  beforeEach(() => {
    for (const k of ["UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN", "KV_REST_API_URL", "KV_REST_API_TOKEN", "VERCEL"]) {
      vi.stubEnv(k, "");
    }
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("allows 10 messages a minute per visitor, then asks them to wait", async () => {
    const { getLimiter, LIMITS } = await freshLimiter();
    const limiter = getLimiter();
    for (let i = 0; i < LIMITS.perMinute; i++) expect(await limiter.check("203.0.113.1")).toEqual({ ok: true });
    const blocked = await limiter.check("203.0.113.1");
    expect(blocked).toMatchObject({ ok: false, reason: "minute" });
    // Another visitor is unaffected.
    expect(await limiter.check("203.0.113.2")).toEqual({ ok: true });
  });

  it("fails closed on Vercel without a rate-limit store", async () => {
    vi.stubEnv("VERCEL", "1");
    const { getLimiter } = await freshLimiter();
    expect(await getLimiter().check("203.0.113.1")).toEqual({ ok: false, reason: "unavailable" });
  });
});
