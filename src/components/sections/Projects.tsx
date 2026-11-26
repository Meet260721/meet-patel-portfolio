import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { ExternalIcon, FolderCodeIcon, GitHubIcon } from "../Icons";
import { Section } from "../Section";
import { TechBadge } from "../TechBadge";

const linkCls =
  "inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent";

/** Rendered only when profile.projects is non-empty (see app/page.tsx). */
export function Projects({ index }: { index: number }) {
  return (
    <Section id="projects" title="Projects" index={index} icon={FolderCodeIcon}>
      <ul className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((p, i) => (
          <li
            key={p.title}
            data-reveal
            style={{ "--d": i % 2 } as CSSProperties}
            className="card card-hover group flex flex-col p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="icon-tile" aria-hidden="true">
                <FolderCodeIcon width={20} height={20} />
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-fg transition-colors group-hover:text-accent">
              {p.title}
            </h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted">{p.description}</p>

            {p.tech.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${p.title}`}>
                {p.tech.map((t) => (
                  <TechBadge key={t} name={t} size="sm" />
                ))}
              </ul>
            )}

            {(p.repo || p.url) && (
              <div className="mt-5 flex gap-5 border-t border-line pt-4">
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
