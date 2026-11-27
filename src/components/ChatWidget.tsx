"use client";

import { type FormEvent, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { ChatIcon, CloseIcon, SendIcon, SparkleIcon } from "./Icons";

type Turn = { role: "user" | "assistant"; content: string; error?: boolean };

interface ChatWidgetProps {
  /** e.g. "Meet" */
  firstName: string;
  starters: string[];
  maxChars: number;
  maxHistory: number;
}

/**
 * Floating "Ask about …" assistant. Answers come from /api/chat, which only
 * uses profile.ts. Non-modal panel: Escape closes it and returns focus.
 */
export function ChatWidget({ firstName, starters, maxChars, maxHistory }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  // Honeypot: real visitors never see or fill this; simple bots often do.
  const [website, setWebsite] = useState("");
  // True while a [data-open-chat] hint sits under the floating button (short phones).
  const [coversHint, setCoversHint] = useState(false);

  const panelId = useId();
  const titleId = useId();
  const inputId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  /** Element that opened the panel, so focus can return there on close. */
  const openerRef = useRef<HTMLElement | null>(null);

  // Any element with [data-open-chat] (e.g. the hero hint) opens the panel.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const trigger = (e.target as Element | null)?.closest?.("[data-open-chat]");
      if (trigger instanceof HTMLElement) {
        openerRef.current = trigger;
        setOpen(true);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Hide the floating button while it would cover a [data-open-chat] hint: the
  // hint opens the chat too. The observer's root is shrunk to the button's own
  // corner of the viewport, so it only fires when the two actually overlap.
  useEffect(() => {
    const button = buttonRef.current;
    const hints = document.querySelectorAll("[data-open-chat]");
    if (!button || hints.length === 0 || typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | undefined;
    const covered = new Set<Element>();
    function observe() {
      observer?.disconnect();
      covered.clear();
      const r = button!.getBoundingClientRect();
      const top = Math.max(0, Math.floor(r.top - 8));
      const left = Math.max(0, Math.floor(r.left - 8));
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) covered.add(e.target);
            else covered.delete(e.target);
          }
          setCoversHint(covered.size > 0);
        },
        { rootMargin: `-${top}px 0px 0px -${left}px` },
      );
      hints.forEach((h) => observer!.observe(h));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [turns, pending]);

  function close() {
    setOpen(false);
    (openerRef.current ?? buttonRef.current)?.focus();
    openerRef.current = null;
  }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || pending || text.length > maxChars) return;

    const history = [...turns.filter((t) => !t.error), { role: "user" as const, content: text }];
    setTurns((t) => [...t, { role: "user", content: text }]);
    setInput("");
    setPending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-maxHistory).map(({ role, content }) => ({ role, content })),
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (res.ok && data.reply) {
        setTurns((t) => [...t, { role: "assistant", content: data.reply! }]);
      } else {
        setTurns((t) => [
          ...t,
          { role: "assistant", content: data.error ?? "Something went wrong. Please try again.", error: true },
        ]);
      }
    } catch {
      setTurns((t) => [
        ...t,
        { role: "assistant", content: "I couldn't reach the server. Check your connection and try again.", error: true },
      ]);
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  function onInputKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends; Shift+Enter adds a new line.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void ask(input);
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (open) return close();
          openerRef.current = null;
          setOpen(true);
        }}
        className={`btn btn-primary fixed bottom-5 right-5 z-40 h-12 px-5 shadow-lg ${
          coversHint && !open ? "invisible" : ""
        }`}
      >
        {open ? <CloseIcon width={18} height={18} /> : <ChatIcon width={18} height={18} />}
        <span>{open ? "Close" : `Ask about ${firstName}`}</span>
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-labelledby={titleId}
        hidden={!open}
        onKeyDown={(e) => e.key === "Escape" && close()}
        className="card fixed bottom-20 right-5 z-40 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden bg-bg shadow-2xl"
      >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="icon-tile h-9 w-9" aria-hidden="true">
            <SparkleIcon width={18} height={18} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-base font-semibold text-fg">
              Ask about {firstName}
            </h2>
            <p className="text-xs text-muted">AI answers from {firstName}&apos;s profile</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close chat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        {/* conversation */}
        <div ref={logRef} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {turns.length === 0 && (
            <div>
              <p className="text-sm text-muted">
                Hi! I can answer questions about {firstName}&apos;s experience, skills and background. Try:
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {starters.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => void ask(q)}
                      className="badge w-full justify-start text-left"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {turns.map((t, i) => (
            <div key={i} className={t.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <p
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  t.role === "user"
                    ? "rounded-br-md bg-accent text-on-accent"
                    : t.error
                      ? "rounded-bl-md border border-line bg-surface text-muted"
                      : "rounded-bl-md bg-surface text-fg"
                }`}
              >
                <span className="sr-only">{t.role === "user" ? "You: " : `${firstName}'s assistant: `}</span>
                {t.content}
              </p>
            </div>
          ))}

          {pending && (
            <div className="flex justify-start">
              <p className="rounded-2xl rounded-bl-md bg-surface px-3.5 py-2.5 text-sm text-muted">
                <span className="chat-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="sr-only">Thinking…</span>
              </p>
            </div>
          )}
        </div>

        {/* composer */}
        <form onSubmit={onSubmit} className="border-t border-line p-3">
          {/* Honeypot: hidden from people and assistive tech, skipped by keyboard. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
          </div>
          <label htmlFor={inputId} className="sr-only">
            Your question about {firstName}
          </label>
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              id={inputId}
              rows={2}
              maxLength={maxChars}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder={`Ask about ${firstName}…`}
              className="min-h-11 flex-1 resize-none rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label="Send question"
              className="btn btn-primary h-11 w-11 shrink-0 justify-center p-0 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SendIcon width={18} height={18} />
            </button>
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-muted">
            <span>AI can make mistakes. Check important details.</span>
            <span aria-hidden="true">
              {input.length}/{maxChars}
            </span>
          </div>
        </form>
      </div>
    </>
  );
}
