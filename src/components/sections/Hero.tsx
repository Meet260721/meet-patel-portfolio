import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "../Icons";

const primaryBtn =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-sm transition-colors hover:bg-accent-hover";
const secondaryBtn =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent";
const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg";

export function Hero({ showResume }: { showResume: boolean }) {
  const { name, title, tagline, location, email, links, resume } = profile;

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:48px_48px] opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-accent-soft opacity-40 blur-3xl"
      />

      <div className="mx-auto max-w-5xl px-6 pb-24 pt-20 sm:pb-32 sm:pt-28">
        <p className="rise inline-flex items-center gap-1.5 text-sm text-muted" style={{ "--i": 0 } as CSSProperties}>
          <MapPinIcon width={16} height={16} />
          {location}
        </p>

        <h1
          id="hero-heading"
          className="rise mt-4 text-5xl font-bold tracking-tight text-fg sm:text-7xl" style={{ "--i": 1 } as CSSProperties}
        >
          {name}
        </h1>
        <p className="rise mt-3 text-2xl font-semibold text-accent sm:text-3xl" style={{ "--i": 2 } as CSSProperties}>
          {title}
        </p>
        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={{ "--i": 3 } as CSSProperties}>
          {tagline}
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ "--i": 4 } as CSSProperties}>
          <a href="#contact" className={primaryBtn}>
            Get in touch
            <ArrowRightIcon width={16} height={16} />
          </a>
          <a href="#experience" className={secondaryBtn}>
            View experience
          </a>
          {showResume && resume && (
            <a href={asset(resume)} download className={secondaryBtn}>
              <DownloadIcon width={16} height={16} />
              Download résumé
            </a>
          )}
        </div>

        <ul className="rise mt-8 flex items-center gap-1" style={{ "--i": 5 } as CSSProperties} aria-label="Profiles">
          {links.github && (
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)" className={iconLink}>
                <GitHubIcon />
              </a>
            </li>
          )}
          {links.linkedin && (
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)" className={iconLink}>
                <LinkedInIcon />
              </a>
            </li>
          )}
          <li>
            <a href={`mailto:${email}`} aria-label={`Email ${email}`} className={iconLink}>
              <MailIcon />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
