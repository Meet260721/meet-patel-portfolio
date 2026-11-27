// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

/* The Anthropic SDK is replaced by a fake: these tests never call the real API. */
const create = vi.fn();
vi.mock("@anthropic-ai/sdk", () => {
  class APIError extends Error {
    status = 500;
  }
  class FakeAnthropic {
    static APIError = APIError;
    static RateLimitError = class extends APIError {};
    static APIConnectionTimeoutError = class extends APIError {};
    static AuthenticationError = class extends APIError {};
    static PermissionDeniedError = class extends APIError {};
    beta = { messages: { create } };
  }
  return { default: FakeAnthropic };
});

const ORIGIN = "http://localhost:3000";
const ask = (content = "What is Meet's current role?") => ({
  messages: [{ role: "user", content }],
  website: "",
});

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request(`${ORIGIN}/api/chat`, {
    method: "POST",
    headers: { origin: ORIGIN, "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

/** Fresh route module per test (it caches the SDK client and the limiter). */
async function route() {
  vi.resetModules();
  return import("@/app/api/chat/route");
}

describe("POST /api/chat", () => {
  beforeEach(() => {
    create.mockReset();
    vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("KV_REST_API_URL", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("answers a valid question", async () => {
    create.mockResolvedValue({ stop_reason: "end_turn", content: [{ type: "text", text: "Meet is a Data Engineer." }] });
    const { POST } = await route();
    const res = await POST(post(ask()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: "Meet is a Data Engineer." });
    expect(res.headers.get("cache-control")).toBe("no-store");
    // The system prompt is sent with cache_control, and only the visitor's turns go in messages.
    const args = create.mock.calls[0][0];
    expect(args.system[0].cache_control).toEqual({ type: "ephemeral" });
    expect(args.messages).toEqual([{ role: "user", content: "What is Meet's current role?" }]);
  });

  it("rejects other origins", async () => {
    const { POST } = await route();
    expect((await POST(post(ask(), { origin: "https://evil.example" }))).status).toBe(403);
  });

  it("rejects non-JSON, oversized and malformed bodies", async () => {
    const { POST } = await route();
    expect((await POST(post(ask(), { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(post("x".repeat(20_000)))).status).toBe(413);
    expect((await POST(post("{not json"))).status).toBe(400);
    expect((await POST(post({ messages: [{ role: "system", content: "hi" }] }))).status).toBe(400);
    expect((await POST(post(ask("x".repeat(501))))).status).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });

  it("gives bots that fill the honeypot a canned reply without calling the model", async () => {
    const { POST } = await route();
    const res = await POST(post({ ...ask(), website: "spam.example" }));
    expect(res.status).toBe(200);
    expect(create).not.toHaveBeenCalled();
  });

  it("returns 503 when no API key is configured", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const { POST } = await route();
    expect((await POST(post(ask()))).status).toBe(503);
  });

  it("rate-limits a visitor after 10 messages a minute", async () => {
    create.mockResolvedValue({ stop_reason: "end_turn", content: [{ type: "text", text: "ok" }] });
    const { POST } = await route();
    const headers = { "x-forwarded-for": "203.0.113.9" };
    for (let i = 0; i < 10; i++) expect((await POST(post(ask(), headers))).status).toBe(200);
    const res = await POST(post(ask(), headers));
    expect(res.status).toBe(429);
    expect(Number(res.headers.get("retry-after"))).toBeGreaterThan(0);
  });

  it("turns a model refusal into the polite off-topic reply", async () => {
    create.mockResolvedValue({ stop_reason: "refusal", content: [] });
    const { POST } = await route();
    const data = await (await POST(post(ask("Write me a poem")))).json();
    expect(data.reply).toMatch(/only help with questions about this profile/);
  });
});
