import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChatWidget } from "@/components/ChatWidget";

const starters = ["What is Meet's current role?", "How can I contact Meet?"];

function setup() {
  return render(<ChatWidget firstName="Meet" starters={starters} maxChars={500} maxHistory={10} />);
}

const toggle = () => screen.getByRole("button", { name: /ask about meet/i });

describe("ChatWidget", () => {
  it("starts closed and opens from its button", () => {
    setup();
    expect(screen.queryByRole("dialog")).toBeNull(); // hidden panels aren't in the a11y tree
    fireEvent.click(toggle());
    expect(screen.getByRole("dialog", { name: "Ask about Meet" })).toBeTruthy();
    for (const q of starters) expect(screen.getByRole("button", { name: q })).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText(/your question about meet/i));
  });

  it("closes on Escape and returns focus to the opener", () => {
    setup();
    const button = toggle();
    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it("opens from any [data-open-chat] element, like the hero hint", () => {
    render(
      <>
        <button type="button" data-open-chat>
          Ask my AI assistant
        </button>
        <ChatWidget firstName="Meet" starters={starters} maxChars={500} maxHistory={10} />
      </>,
    );
    act(() => screen.getByRole("button", { name: "Ask my AI assistant" }).click());
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it("hides its floating button while that would cover a [data-open-chat] hint", () => {
    let fire: (hit: boolean) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: IntersectionObserverCallback) {
          fire = (hit) => cb([{ isIntersecting: hit, target: document.querySelector("[data-open-chat]")! } as never], this as never);
        }
        observe() {}
        disconnect() {}
      },
    );
    render(
      <>
        <button type="button" data-open-chat>
          Ask my AI assistant
        </button>
        <ChatWidget firstName="Meet" starters={starters} maxChars={500} maxHistory={10} />
      </>,
    );
    const button = toggle();
    expect(button.className).not.toContain("invisible");
    act(() => fire(true));
    expect(button.className).toContain("invisible");
    act(() => fire(false));
    expect(button.className).not.toContain("invisible");
  });

  it("sends the question (with the honeypot field) and shows the reply", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ reply: "Meet is a Data Engineer at Teresa Pharma LLC." }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    setup();
    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("button", { name: starters[0] }));

    await screen.findByText("Meet is a Data Engineer at Teresa Pharma LLC.");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/chat");
    expect(JSON.parse(init.body)).toEqual({ messages: [{ role: "user", content: starters[0] }], website: "" });
  });

  it("shows the server's error message when a request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "Please wait a moment." }), { status: 429 })),
    );
    setup();
    fireEvent.click(toggle());
    const input = screen.getByLabelText(/your question about meet/i);
    fireEvent.change(input, { target: { value: "Hello?" } });
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(screen.getByText("Please wait a moment.")).toBeTruthy());
  });

  it("doesn't send an empty message", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    setup();
    fireEvent.click(toggle());
    expect((screen.getByRole("button", { name: "Send question" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.keyDown(screen.getByLabelText(/your question about meet/i), { key: "Enter" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
