/**
 * Shape of the data that drives the whole site.
 * Every component reads from a `Profile` object — nothing personal is hard-coded.
 */

/** Year and month, e.g. "2024-06". */
export type YearMonth = `${number}-${number}`;

export interface SocialLinks {
  /** Full profile URL, e.g. "https://www.linkedin.com/in/your-handle". */
  linkedin?: string;
  /** Full profile URL, e.g. "https://github.com/your-handle". */
  github?: string;
}

export interface Highlight {
  /** Short figure, e.g. "~40%". */
  value: string;
  /** What the figure means, e.g. "faster warehouse queries". */
  label: string;
}

export interface Experience {
  company: string;
  role: string;
  /** Start month, "YYYY-MM". */
  start: YearMonth;
  /** End month, "YYYY-MM", or `null` for a current role. */
  end: YearMonth | null;
  location?: string;
  /** One accomplishment per bullet. */
  bullets: string[];
  /** Tools used in this role, shown as tags. */
  tech?: string[];
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  start: YearMonth;
  end: YearMonth;
  location?: string;
}

export interface SkillGroup {
  /** Group heading, e.g. "Languages". */
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  /** Source-code link (optional). */
  repo?: string;
  /** Live demo / write-up link (optional). */
  url?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Issue month, "YYYY-MM". */
  date?: YearMonth;
  url?: string;
}

export interface Profile {
  name: string;
  /** Short title shown in the hero, e.g. "Data Engineer". */
  title: string;
  /** One-line pitch under the title in the hero. */
  tagline: string;
  location: string;
  /**
   * Profile photo, as a path in public/ ending in ".webp", e.g. "/images/profile.webp".
   * The site loads sized variants next to it (profile-192/384/640.webp, made by
   * scripts/optimize-photo.sh). Omit to show the hero without a photo.
   */
  photo?: string;
  /** About section — one string per paragraph. */
  summary: string[];
  /** Optional headline numbers shown in the About section. */
  highlights?: Highlight[];
  email: string;
  links: SocialLinks;
  /**
   * Path of a résumé inside `public/`, e.g. "/resume.pdf".
   * The download button is hidden automatically if the file does not exist.
   */
  resume?: string;
  experience: Experience[];
  /** Hidden when empty. */
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  /** Hidden when empty. */
  certifications: Certification[];
  /** SEO metadata. */
  seo: {
    /** <title> and Open Graph title. */
    title: string;
    /** Meta description (aim for 120–160 characters). */
    description: string;
    keywords?: string[];
  };
}
