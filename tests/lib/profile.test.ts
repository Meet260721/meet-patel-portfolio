import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { profile as example } from "@/data/profile.example";
import { sections } from "@/lib/sections";

describe("profile data", () => {
  it.each([
    ["profile.ts", profile],
    ["profile.example.ts", example],
  ])("%s has the required content", (_, p) => {
    expect(p.name).toBeTruthy();
    expect(p.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(p.experience.length).toBeGreaterThan(0);
    expect(p.seo.description.length).toBeLessThanOrEqual(170);
    for (const job of p.experience) {
      expect(job.start).toMatch(/^\d{4}-\d{2}$/);
      if (job.end) expect(job.end >= job.start).toBe(true);
    }
  });

  it("never publishes a phone number", () => {
    expect(JSON.stringify(profile)).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });

  it("hides sections that have no data", () => {
    const ids = sections.map((s) => s.id);
    expect(ids.includes("projects")).toBe(profile.projects.length > 0);
    expect(ids).toContain("contact");
  });

  it("leaves out sections listed in hiddenSections", () => {
    const ids = sections.map((s) => s.id);
    for (const id of profile.hiddenSections ?? []) expect(ids).not.toContain(id);
  });
});
