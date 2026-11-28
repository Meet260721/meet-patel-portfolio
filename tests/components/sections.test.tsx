import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";

describe("Hero", () => {
  it("shows the name, title, availability and key links", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeTruthy();
    expect(screen.getByText(profile.title)).toBeTruthy();
    if (profile.availability) expect(screen.getByText(/open to/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /get in touch/i }).getAttribute("href")).toBe("#contact");
    expect(screen.getByRole("link", { name: /résumé/i }).getAttribute("href")).toBe("/resume");
    expect(screen.getByRole("button", { name: /ask my ai assistant/i }).hasAttribute("data-open-chat")).toBe(true);
  });

  it("gives the photo alt text", () => {
    render(<Hero />);
    if (profile.photo) expect(screen.getByRole("img", { name: profile.name })).toBeTruthy();
  });

  it("labels external links for screen readers", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "GitHub (opens in new tab)" }).getAttribute("rel")).toContain("noopener");
  });
});

describe("Experience", () => {
  it("shows the first 4 bullets and puts the rest behind 'Show more'", () => {
    render(<Experience index={2} />);
    const [first] = screen.getAllByRole("article");
    const job = profile.experience[0];
    const details = first.querySelector("details");
    if (job.bullets.length > 4) {
      expect(details).not.toBeNull();
      expect(within(first).getByText(`Show ${job.bullets.length - 4} more`)).toBeTruthy();
      expect(details!.querySelectorAll("li")).toHaveLength(job.bullets.length - 4);
    }
    expect(within(first).getByText(job.company)).toBeTruthy();
  });

  it("bolds figures like ~40%", () => {
    render(<Experience index={2} />);
    const figures = [...document.querySelectorAll("strong")].map((s) => s.textContent);
    expect(figures.length).toBeGreaterThan(0);
    for (const f of figures) expect(f).toMatch(/^~?\d+(\.\d+)?%$/);
  });

  it("marks the current role", () => {
    render(<Experience index={2} />);
    expect(screen.getAllByText("Current")).toHaveLength(profile.experience.filter((j) => j.end === null).length);
  });
});

describe("Contact", () => {
  it("links to email, profiles and the résumé, with accessible names", () => {
    render(<Contact index={5} />);
    const email = screen.getByRole("link", { name: /^email/i });
    expect(email.getAttribute("href")).toBe(`mailto:${profile.email}`);
    if (profile.links.linkedin) expect(screen.getByRole("link", { name: /^linkedin/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /view résumé/i }).getAttribute("href")).toBe("/resume");
    expect(document.body.textContent).not.toMatch(/phone/i);
  });
});

describe("Projects", () => {
  it.runIf(profile.projects.length > 0)("shows each project with its highlights and links", () => {
    render(<Projects index={3} />);
    for (const p of profile.projects) {
      const card = screen.getByRole("heading", { level: 3, name: p.title }).closest("li")!;
      const c = within(card);
      expect(c.getByText(p.description)).toBeTruthy();
      for (const h of p.highlights ?? []) expect(c.getByText(h)).toBeTruthy();
      if (p.repo) {
        const link = c.getByRole("link", { name: new RegExp(`source\\s*code for ${p.title}`, "i") });
        expect(link.getAttribute("href")).toBe(p.repo);
        expect(link.getAttribute("rel")).toContain("noopener");
      }
    }
  });
});
