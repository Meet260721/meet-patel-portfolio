import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../Icons";
import { Section } from "../Section";

function handle(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function Contact({ index, showResume }: { index: number; showResume: boolean }) {
  const { email, links, resume } = profile;

  const channels = [
    { label: "Email", value: email, href: `mailto:${email}`, Icon: MailIcon, external: false },
    links.linkedin && {
      label: "LinkedIn",
      value: handle(links.linkedin),
      href: links.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    links.github && {
      label: "GitHub",
      value: handle(links.github),
      href: links.github,
      Icon: GitHubIcon,
      external: true,
    },
  ].filter(Boolean) as {
    label: string;
    value: string;
    href: string;
    Icon: typeof MailIcon;
    external: boolean;
  }[];

  return (
    <Section id="contact" title="Get in touch" index={index}>
      <p data-reveal className="max-w-2xl text-lg leading-relaxed text-muted">
        Have a question, an opportunity, or just want to connect? My inbox is always open —
        I&apos;ll get back to you as soon as I can.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {channels.map(({ label, value, href, Icon, external }) => (
          <li key={label} data-reveal>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-accent"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{label}</span>
                <span className="block font-medium text-fg [overflow-wrap:anywhere] group-hover:text-accent">
                  {value}
                </span>
                {external && <span className="sr-only">(opens in new tab)</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {showResume && resume && (
        <div data-reveal className="mt-8">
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
