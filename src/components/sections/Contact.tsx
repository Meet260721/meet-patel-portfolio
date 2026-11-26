import type { ComponentType, SVGProps } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, SendIcon } from "../Icons";
import { Section } from "../Section";

interface Channel {
  label: string;
  /** Accessible name; starts with the visible label (WCAG 2.5.3). */
  ariaLabel: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  external: boolean;
}

/**
 * Same button system as the hero; all three share one size.
 * - sm and up: equal height (h-12), padding (px-6) and min width, gap-4.
 * - phones: icon beside label, natural widths sharing one row from 360px
 *   (gap-2 here: gap-4 would push GitHub to a second row at 360px).
 */
const btnSize =
  "h-11 w-full justify-center gap-1.5 px-2.5 text-[13px] sm:h-12 sm:w-auto sm:min-w-36 sm:gap-2 sm:px-6 sm:text-sm";
const iconSize = "h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]";

export function Contact({ index, showResume }: { index: number; showResume: boolean }) {
  const { name, email, links, resume } = profile;

  // Addresses and URLs come from profile.ts; only the labels are shown.
  const channels: Channel[] = [
    {
      label: "Email",
      ariaLabel: `Email ${name}`,
      href: `mailto:${email}`,
      Icon: MailIcon,
      external: false,
    },
  ];
  if (links.linkedin) {
    channels.push({
      label: "LinkedIn",
      ariaLabel: `LinkedIn profile of ${name} (opens in new tab)`,
      href: links.linkedin,
      Icon: LinkedInIcon,
      external: true,
    });
  }
  if (links.github) {
    channels.push({
      label: "GitHub",
      ariaLabel: `GitHub profile of ${name} (opens in new tab)`,
      href: links.github,
      Icon: GitHubIcon,
      external: true,
    });
  }

  return (
    <Section id="contact" title="Get in touch" index={index} icon={SendIcon}>
      <div data-reveal className="card relative overflow-hidden px-4 py-12 sm:px-12 sm:py-16">
        {/* decorative glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
        />

        {/* Centered column: text → (mb-8) buttons. The section heading sits above
            the panel in the same position as every other section. */}
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="mb-8 text-lg leading-relaxed text-muted">
            Have a question, an opportunity, or just want to connect? My inbox is always open —
            I&apos;ll get back to you as soon as I can.
          </p>

          <ul className="flex flex-wrap justify-center gap-2 sm:gap-4" aria-label="Contact links">
            {channels.map(({ label, ariaLabel, href, Icon, external }, i) => (
              <li key={label} className="flex-auto sm:flex-none">
                <a
                  href={href}
                  aria-label={ariaLabel}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"} ${btnSize}`}
                >
                  <Icon width={18} height={18} className={i === 0 ? iconSize : `${iconSize} text-accent`} />
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {showResume && resume && (
            <div className="mt-4">
              <a href={asset(resume)} download className="btn btn-ghost h-12 px-6">
                <DownloadIcon width={16} height={16} className="text-accent" />
                Download résumé (PDF)
              </a>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
