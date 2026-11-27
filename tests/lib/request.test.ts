// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { clientIp, isAllowedOrigin, isJson, MAX_BODY_BYTES, readLimitedBody } from "@/lib/security/request";

const req = (headers: Record<string, string>, body?: string) =>
  new Request("http://localhost:3000/api/chat", { method: "POST", headers, body });

describe("request checks", () => {
  it("allows only the site's own origin", () => {
    vi.stubEnv("VERCEL", "");
    expect(isAllowedOrigin(req({ origin: "http://localhost:3000" }))).toBe(true);
    expect(isAllowedOrigin(req({ origin: "https://evil.example" }))).toBe(false);
    expect(isAllowedOrigin(req({}))).toBe(false);
  });

  it("drops localhost origins on Vercel", () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("VERCEL_URL", "portfolio-abc.vercel.app");
    expect(isAllowedOrigin(req({ origin: "http://localhost:3000" }))).toBe(false);
    expect(isAllowedOrigin(req({ origin: "https://portfolio-abc.vercel.app" }))).toBe(true);
  });

  it("accepts JSON only", () => {
    expect(isJson(req({ "content-type": "application/json; charset=utf-8" }))).toBe(true);
    expect(isJson(req({ "content-type": "text/plain" }))).toBe(false);
  });

  it("refuses bodies over the limit", async () => {
    expect(await readLimitedBody(req({}, "{}"))).toBe("{}");
    expect(await readLimitedBody(req({}, "x".repeat(MAX_BODY_BYTES + 1)))).toBe("too-large");
  });

  it("reads the first forwarded IP", () => {
    expect(clientIp(req({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(clientIp(req({ "x-real-ip": "203.0.113.8" }))).toBe("203.0.113.8");
    expect(clientIp(req({}))).toBe("unknown");
  });
});
