import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, CHAT_LIMITS } from "@/lib/assistant";

/**
 * POST /api/chat: the "Ask about …" assistant.
 *
 * - ANTHROPIC_API_KEY is read here, on the server only (never NEXT_PUBLIC_).
 * - Answers come only from src/data/profile.ts (see src/lib/assistant.ts).
 * - Errors are generic: no stack traces, no request content in logs.
 */

export const runtime = "nodejs";
// Hard ceiling for the whole request on Vercel (the Claude call itself times out sooner).
export const maxDuration = 30;

const MODEL = "claude-sonnet-5-5";
const API_TIMEOUT_MS = 20_000;

type ChatTurn = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = buildSystemPrompt();

let client: Anthropic | null = null;
function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  client ??= new Anthropic({ timeout: API_TIMEOUT_MS, maxRetries: 1 });
  return client;
}

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

const MESSAGES = {
  badRequest: "Sorry, I couldn't read that message. Please try again.",
  tooLong: `Please keep your message under ${CHAT_LIMITS.maxMessageChars} characters.`,
  notConfigured: "The assistant isn't available right now. Please use the contact links instead.",
  busy: "The assistant is busy right now. Please try again in a minute.",
  failed: "Something went wrong on my side. Please try again, or use the contact links.",
  offTopic:
    "I can only help with questions about this profile, such as experience, skills, education or how to get in touch.",
} as const;

/** Validates and trims the conversation; returns null when the shape is wrong. */
function parseMessages(body: unknown): ChatTurn[] | "too-long" | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return null;
  }
  const raw = (body as { messages: unknown[] }).messages;
  const turns: ChatTurn[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    if (!text) return null;
    if (role === "user" && text.length > CHAT_LIMITS.maxMessageChars) return "too-long";
    // Assistant turns come back from the client; cap them so history can't be inflated.
    turns.push({ role, content: role === "assistant" ? text.slice(0, 2_000) : text });
  }
  const recent = turns.slice(-CHAT_LIMITS.maxHistory);
  // The API expects the conversation to start with a user turn and end with one.
  while (recent.length && recent[0].role !== "user") recent.shift();
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: MESSAGES.badRequest });
  }

  const messages = parseMessages(body);
  if (messages === "too-long") return json(400, { error: MESSAGES.tooLong });
  if (!messages) return json(400, { error: MESSAGES.badRequest });

  const anthropic = getClient();
  if (!anthropic) return json(503, { error: MESSAGES.notConfigured });

  try {
    const response = await anthropic.beta.messages.create({
      model: MODEL,
      max_tokens: CHAT_LIMITS.maxOutputTokens,
      // Short factual answers: no extended thinking, low effort, so all of the
      // 400-token budget goes to the reply.
      thinking: { type: "between_tools" },
      output_config: { effort: "low" },
      // If the model declines a borderline question, the API retries on a
      // fallback model chosen by refusal category.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      // The profile-based system prompt is identical on every request: cache it.
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
    });

    if (response.stop_reason === "refusal") {
      return json(200, { reply: MESSAGES.offTopic });
    }

    const reply = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    if (!reply) return json(502, { error: MESSAGES.failed });
    return json(200, { reply: response.stop_reason === "max_tokens" ? `${reply}…` : reply });
  } catch (error) {
    // Log only the error class and status: never the key, the request or the messages.
    if (error instanceof Anthropic.RateLimitError) {
      console.error("[chat] upstream rate limit", error.status);
      return json(429, { error: MESSAGES.busy });
    }
    if (error instanceof Anthropic.APIConnectionTimeoutError) {
      console.error("[chat] upstream timeout");
      return json(504, { error: MESSAGES.busy });
    }
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error("[chat] upstream auth error", error.status);
      return json(503, { error: MESSAGES.notConfigured });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("[chat] upstream error", error.status);
      return json(502, { error: MESSAGES.failed });
    }
    console.error("[chat] unexpected error", error instanceof Error ? error.name : typeof error);
    return json(500, { error: MESSAGES.failed });
  }
}
