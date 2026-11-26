import { profile } from "@/data/profile";

export interface NavSection {
  id: string;
  label: string;
}

/** Sections in page order; empty ones are dropped from the page and the nav. */
export const sections: NavSection[] = [
  { id: "about", label: "About", show: profile.summary.length > 0 },
  { id: "experience", label: "Experience", show: profile.experience.length > 0 },
  { id: "projects", label: "Projects", show: profile.projects.length > 0 },
  { id: "skills", label: "Skills", show: profile.skills.length > 0 },
  {
    id: "education",
    label: "Education",
    show: profile.education.length > 0 || profile.certifications.length > 0,
  },
  { id: "contact", label: "Contact", show: true },
]
  .filter((s) => s.show)
  .map(({ id, label }) => ({ id, label }));
