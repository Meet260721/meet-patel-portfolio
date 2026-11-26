import type { ComponentType, SVGProps } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../Icons";
import { Section } from "../Section";

interface Channel {
  label: string;
  /** Accessible name; starts with the visible label (WCAG 2.5.3). */
  ariaLabel: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  external: boolean;
}

const buttonCls =
  "group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-3 text-sm sm:gap-2.5 sm:px-5 font-semibold text-fg transition-colors hover:border-accent hover:text-accent";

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
    <Section id="contact" title="Get in touch" index={index}>
      <p data-reveal className="max-w-2xl text-lg leading-relaxed text-muted">
        Have a question, an opportunity, or just want to connect? My inbox is always open —
        I&apos;ll get back to you as soon as I can.
      </p>

      <ul data-reveal className="mt-10 flex flex-wrap gap-2 sm:gap-3" aria-label="Contact links">
        {channels.map(({ label, ariaLabel, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={ariaLabel}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={buttonCls}
            >
              <Icon width={18} height={18} className="text-accent" />
              {label}
            </a>
          </li>
        ))}
      </ul>

      {showResume && resume && (
        <div data-reveal className="mt-6">
          <a
            href={asset(resume)}
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-sm transition-colors hover:bg-accent-hover"
          >
            <DownloadIcon width={16} height={16} />
            Download résumé (PDF)
          </a>
        </div>
      )}
    </Section>
  );
}
