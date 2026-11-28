import { profile, type Profile, type SectionId } from "@/data/profile";

export interface NavSection {
  id: string;
  label: string;
}

/**
 * Home-page sections in page order. Empty ones, and any listed in
 * `hiddenSections`, are dropped from the page and the nav.
 */
export function visibleSections(p: Profile = profile): NavSection[] {
  return [
    { id: "about", label: "About", show: p.summary.length > 0 },
    { id: "experience", label: "Experience", show: p.experience.length > 0 },
    { id: "projects", label: "Projects", show: p.projects.length > 0 },
    { id: "skills", label: "Skills", show: p.skills.length > 0 },
    {
      id: "education",
      label: "Education",
      show: p.education.length > 0 || p.certifications.length > 0,
    },
    { id: "contact", label: "Contact", show: true },
  ]
    .filter((s) => s.show && !p.hiddenSections?.includes(s.id as SectionId))
    .map(({ id, label }) => ({ id, label }));
}

export const sections = visibleSections();
