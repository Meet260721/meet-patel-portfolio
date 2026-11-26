import type { CSSProperties } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import { techVisual } from "@/lib/tech";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SparkleIcon,
} from "../Icons";
import { TechMark } from "../TechBadge";

const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-muted transition-all hover:-translate-y-0.5 hover:border-line hover:bg-surface hover:text-accent";

/** Stagger index for the CSS entrance animation. */
const rise = (i: number) => ({ "--i": i }) as CSSProperties;

/** Skills that have a brand logo, shown as the hero's "core stack". */
const coreStack = profile.skills
  .flatMap((g) => g.items)
  .filter((s) => techVisual(s).kind === "logo")
  .slice(0, 6);

/** Decorative pipelines: vertical position, duration, delay, colour variant. */
const pipes = [
  { top: "22%", dur: "9s", delay: "0s", alt: false },
  { top: "48%", dur: "12s", delay: "-4s", alt: true },
  { top: "71%", dur: "10s", delay: "-7s", alt: false },
  { top: "88%", dur: "14s", delay: "-2s", alt: true },
];

/**
 * Circular photo with a cyan → violet ring and soft glow.
 * Above the text on phones, beside it from md up. Likely the LCP element on
 * desktop, so it is fetched eagerly with high priority (Next 16 replaces the
 * deprecated `priority` prop with this).
 */
function ProfilePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rise relative shrink-0 self-start md:order-last md:self-center" style={rise(1)}>
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />
      <div className="relative rounded-full bg-gradient-to-br from-accent to-accent-2 p-[3px] shadow-[0_24px_60px_-24px_var(--glow-2)]">
        <Image
          src={src}
          alt={alt}
          width={288}
          height={288}
          sizes="(min-width: 1024px) 288px, (min-width: 768px) 224px, 144px"
          loading="eager"
          fetchPriority="high"
          className="h-36 w-36 rounded-full border-4 border-bg bg-surface object-cover md:h-56 md:w-56 lg:h-72 lg:w-72"
        />
      </div>
    </div>
  );
}

export function Hero({ showResume }: { showResume: boolean }) {
  const { name, title, tagline, location, availability, photo, email, links, resume } = profile;
  const openTo = availability?.roles?.length
    ? `Open to ${availability.roles.join(" / ")} roles`
    : availability?.status;

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      {/* ---- animated background (decorative) ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-aurora" />
        <div className="hero-grid absolute inset-0" />
        <div className="pipes">
          {pipes.map((p) => (
            <span
              key={p.top}
              className={p.alt ? "pipe pipe-alt" : "pipe"}
              style={{ top: p.top, "--dur": p.dur, "--delay": p.delay } as CSSProperties}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="mx-auto max-w-5xl px-6 pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
          {photo && <ProfilePhoto src={photo} alt={name} />}
          <div className="min-w-0 md:flex-1">
            <div className="rise flex flex-wrap items-center gap-2" style={rise(0)}>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/85 px-3 py-1 font-mono text-xs text-muted">
                <MapPinIcon width={14} height={14} className="text-accent" />
                {location}
              </p>
              {openTo && (
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
                  <span aria-hidden="true" className="pulse-dot relative h-2 w-2 rounded-full bg-accent" />
                  {openTo}
                  {availability?.workplace && <span className="text-muted">· {availability.workplace}</span>}
                </p>
              )}
            </div>

            <h1
              id="hero-heading"
              className="rise mt-6 text-5xl font-bold tracking-tight text-fg sm:text-7xl"
              style={rise(1)}
            >
              {name}
            </h1>
            <p className="rise mt-3 font-display text-2xl font-semibold sm:text-4xl" style={rise(2)}>
              <span className="text-gradient">{title}</span>
              <span className="caret text-accent" aria-hidden="true" />
            </p>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={rise(3)}>
              {tagline}
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={rise(4)}>
              <a href="#contact" className="btn btn-primary">
                Get in touch
                <ArrowRightIcon width={16} height={16} className="btn-arrow" />
              </a>
              <a href="#experience" className="btn btn-ghost">
                View experience
              </a>
              {showResume && resume && (
                <a href={asset(resume)} download className="btn btn-ghost">
                  <DownloadIcon width={16} height={16} />
                  Download résumé
                </a>
              )}
              <ul className="flex items-center gap-1 sm:ml-2" aria-label="Profiles">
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
                  <a href={`mailto:${email}`} aria-label={`Email ${name}`} className={iconLink}>
                    <MailIcon />
                  </a>
                </li>
              </ul>
            </div>

            {/* Opens the chat widget (ChatWidget listens for clicks on [data-open-chat]). */}
            <button
              type="button"
              data-open-chat
              className="rise group mt-6 inline-flex items-center gap-2 rounded-md text-sm text-muted transition-colors hover:text-accent"
              style={rise(5)}
            >
              <SparkleIcon width={16} height={16} className="text-accent" />
              <span className="text-left">
                <span className="hidden sm:inline">Questions? </span>
                <span className="font-medium text-fg group-hover:text-accent">Ask my AI assistant</span> about my
                experience
              </span>
              <ArrowRightIcon width={14} height={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {coreStack.length > 0 && (
          <div className="rise mt-14 flex flex-wrap items-center gap-x-5 gap-y-3" style={rise(6)}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Core stack</p>
            <ul className="flex flex-wrap items-center gap-2">
              {coreStack.map((s) => (
                <li
                  key={s}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/85 px-2.5 py-1.5 text-sm text-fg transition-all hover:-translate-y-0.5 hover:border-line-strong"
                >
                  <TechMark name={s} size={16} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
