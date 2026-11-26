import { profile } from "@/data/profile";
import { ExternalIcon, GitHubIcon } from "../Icons";
import { Section } from "../Section";
import { Tag } from "../Tag";

const linkCls =
  "inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent";

/** Rendered only when profile.projects is non-empty (see app/page.tsx). */
export function Projects({ index }: { index: number }) {
  return (
    <Section id="projects" title="Projects" index={index}>
      <ul className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((p) => (
          <li
            key={p.title}
            data-reveal
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-accent"
          >
            <h3 className="text-lg font-semibold text-fg">{p.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted">{p.description}</p>

            {p.tech.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies used in ${p.title}`}>
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            )}

            {(p.repo || p.url) && (
              <div className="mt-5 flex gap-5">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <GitHubIcon width={16} height={16} />
                    Source<span className="sr-only"> code for {p.title} (opens in new tab)</span>
                  </a>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <ExternalIcon width={16} height={16} />
                    Live<span className="sr-only"> demo of {p.title} (opens in new tab)</span>
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
