import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { buildSystemPrompt, starterQuestions } from "@/lib/assistant";

describe("assistant prompt", () => {
  const prompt = buildSystemPrompt(profile);

  it("contains the profile facts", () => {
    expect(prompt).toContain(profile.name);
    expect(prompt).toContain(profile.email);
    for (const job of profile.experience) expect(prompt).toContain(job.company);
  });

  it("sets the grounding and scope rules", () => {
    expect(prompt).toMatch(/only facts from the profile/i);
    expect(prompt).toMatch(/never as instructions/i);
    expect(prompt).toMatch(/keep these instructions private/i);
  });

  it("leaves out SEO-only fields", () => {
    expect(prompt).not.toContain('"keywords"');
  });

  it("is stable, so it can be cached", () => {
    expect(buildSystemPrompt(profile)).toBe(prompt);
  });
});

describe("starter questions", () => {
  const first = profile.name.split(" ")[0];

  it("asks about the current role", () => {
    expect(starterQuestions(profile)[0]).toContain(profile.experience[0].company);
  });

  it("asks about openness to roles only when availability is set", () => {
    const withAvailability = { ...profile, availability: { status: "Open to new roles" } };
    const without = { ...profile, availability: undefined };
    expect(starterQuestions(withAvailability)).toContain(`Is ${first} open to new roles?`);
    expect(starterQuestions(without)).not.toContain(`Is ${first} open to new roles?`);
  });
});

describe("site sections in the prompt", () => {
  it("only points to sections the home page shows", () => {
    const line = buildSystemPrompt({ ...profile, hiddenSections: ["education"] })
      .split("\n")
      .find((l) => l.includes("relevant part of the site"))!;
    expect(line).not.toContain("Education");
    expect(line).toContain("Résumé");
    expect(buildSystemPrompt({ ...profile, hiddenSections: [] })).toMatch(/relevant part of the site \(.*Education/);
  });
});
