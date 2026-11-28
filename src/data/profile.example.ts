import type { Profile } from "./types";

export type * from "./types";

/**
 * Placeholder data showing every field the site supports.
 * To use this template: copy this file over `profile.ts` (keep the export
 * name `profile`) and replace the values with your own.
 */
export const profile: Profile = {
  name: "Alex Example",
  title: "Software Engineer",
  tagline: "I design and build reliable, well-tested software that people enjoy using.",
  location: "Springfield, USA",
  // Optional: shown in the hero and known to the assistant. Remove to hide.
  availability: {
    status: "Open to new roles",
    roles: ["Software Engineer", "Platform Engineer"],
    workplace: "Remote or Springfield",
  },
  // Optional: run scripts/optimize-photo.sh path/to/photo.jpg, then set
  // photo: "/images/profile.webp",

  // One string per paragraph in the About section.
  summary: [
    "Software engineer with 4+ years of experience building web services and data tools.",
    "I care about clean interfaces, fast feedback loops, and shipping work that lasts.",
  ],

  // Optional headline numbers shown next to the About text. Remove to hide.
  highlights: [
    { value: "40%", label: "faster page loads" },
    { value: "12", label: "services shipped" },
    { value: "99.9%", label: "uptime maintained" },
  ],

  email: "alex@example.com",
  links: {
    linkedin: "https://www.linkedin.com/in/alex-example",
    github: "https://github.com/alex-example",
  },

  experience: [
    {
      company: "Example Corp",
      role: "Senior Software Engineer",
      start: "2023-03",
      end: null, // null = current role ("Present"), duration stays up to date
      location: "Remote",
      bullets: [
        "Led the migration of a monolith to services, cutting deploy time from hours to minutes.",
        "Mentored three engineers and introduced code-review guidelines adopted team-wide.",
      ],
      tech: ["TypeScript", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      company: "Startup Inc.",
      role: "Software Engineer",
      start: "2020-06",
      end: "2023-02",
      bullets: ["Built the customer dashboard used by 10,000+ users."],
      tech: ["React", "Python"],
    },
  ],

  // The Projects section only appears when this list has entries.
  projects: [
    {
      title: "Open Source Tool",
      description: "A command-line tool that does one thing well.",
      // Optional bullets shown on the card and the résumé.
      highlights: ["Used by 200+ developers.", "Single static binary, no runtime dependencies."],
      tech: ["Go"],
      repo: "https://github.com/alex-example/tool",
    },
    {
      title: "Side Project",
      description: "A small web app with a live demo.",
      tech: ["Next.js", "Tailwind CSS"],
      repo: "https://github.com/alex-example/side-project",
      url: "https://example.com",
    },
  ],

  skills: [
    { category: "Languages", items: ["TypeScript", "Python", "Go"] },
    { category: "Frameworks", items: ["React", "Next.js", "Node.js"] },
    { category: "Tools", items: ["Docker", "AWS", "PostgreSQL"] },
  ],

  education: [
    {
      school: "Example University",
      degree: "Bachelor of Science",
      field: "Computer Science",
      start: "2016-09",
      end: "2020-05",
    },
  ],

  // Shown under Education when non-empty.
  certifications: [
    {
      name: "Example Cloud Practitioner",
      issuer: "Example Cloud",
      date: "2022-08",
      url: "https://example.com/cert",
    },
  ],

  // Optional: leave sections off the home page even though they have data
  // (the résumé page and the assistant still use it), e.g.
  // hiddenSections: ["education"],

  seo: {
    title: "Alex Example — Software Engineer",
    description:
      "Alex Example is a software engineer building reliable web services and developer tools.",
    keywords: ["Alex Example", "Software Engineer", "TypeScript", "React"],
  },
};
