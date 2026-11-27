import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import ResumePage from "@/app/resume/page";

describe("/resume page", () => {
  it("lists every role with all of its bullets", () => {
    render(<ResumePage />);
    for (const job of profile.experience) {
      expect(screen.getByRole("heading", { name: `${job.role} · ${job.company}` })).toBeTruthy();
      for (const b of job.bullets) expect(screen.getByText(b)).toBeTruthy();
    }
  });

  it("includes skills and education", () => {
    render(<ResumePage />);
    for (const e of profile.education) expect(screen.getByText(e.school)).toBeTruthy();
    for (const g of profile.skills) expect(screen.getByText(g.category)).toBeTruthy();
  });

  it("leaves out empty sections", () => {
    render(<ResumePage />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings.includes("Projects")).toBe(profile.projects.length > 0);
    expect(headings.includes("Certifications")).toBe(profile.certifications.length > 0);
  });

  it("has a print button and a way back", () => {
    render(<ResumePage />);
    expect(screen.getByRole("button", { name: /print \/ save as pdf/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /back to portfolio/i }).getAttribute("href")).toBe("/");
  });
});
