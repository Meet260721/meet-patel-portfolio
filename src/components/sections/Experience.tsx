import { profile } from "@/data/profile";
import { formatRange } from "@/lib/dates";
import { Duration } from "../Duration";
import { BriefcaseIcon, ChevronDownIcon, MapPinIcon } from "../Icons";
import { Section } from "../Section";
import { TechBadge } from "../TechBadge";

/** Bullets shown before "Show more"; list the strongest first in profile.ts. */
const VISIBLE_BULLETS = 4;

/** Figures like "~30%" or "25%", bolded so a skimming reader sees them first. */
const METRIC = /(~?\d+(?:\.\d+)?%)/;

function Bullet({ text }: { text: string }) {
  return (
    <li className="relative pl-5">
      <span
        aria-hidden="true"
        className="absolute left-0 top-[0.7em] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
      />
      {text.split(METRIC).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-fg">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </li>
  );
}

export function Experience({ index }: { index: number }) {
  return (
    <Section id="experience" title="Experience" index={index} icon={BriefcaseIcon}>
      <ol className="relative space-y-8 pl-6 sm:pl-10">
        {/* timeline rail */}
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent via-line-strong to-transparent"
        />
        {profile.experience.map((job, i) => {
          const current = job.end === null;
          return (
            <li key={`${job.company}-${job.start}`} data-reveal className="relative">
              {/* timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-7 h-[11px] w-[11px] rounded-full ring-4 ring-bg sm:-left-10 ${
                  current ? "pulse-dot bg-accent" : "bg-line-strong"
                }`}
              />

              <article className="card card-hover p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <h3 className="text-xl font-semibold text-fg">
                    {job.role} <span className="font-normal text-muted">at</span>{" "}
                    <span className="text-accent">{job.company}</span>
                  </h3>
                  {current && (
                    <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent">
                      Current
                    </span>
                  )}
                </div>

                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
                  <time dateTime={job.start}>{formatRange(job.start, job.end)}</time>
                  <span aria-hidden="true">·</span>
                  <Duration id={`duration-${i}`} start={job.start} end={job.end} />
                  {job.location && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPinIcon width={12} height={12} />
                        {job.location}
                      </span>
                    </>
                  )}
                </p>

                <ul className="mt-5 space-y-2.5 leading-relaxed text-muted">
                  {job.bullets.slice(0, VISIBLE_BULLETS).map((b) => (
                    <Bullet key={b} text={b} />
                  ))}
                </ul>

                {/* Native disclosure: works without JS, keyboard and screen-reader friendly. */}
                {job.bullets.length > VISIBLE_BULLETS && (
                  <details className="group mt-3">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md text-sm font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
                      <ChevronDownIcon width={16} height={16} className="transition-transform group-open:rotate-180" />
                      <span className="group-open:hidden">Show {job.bullets.length - VISIBLE_BULLETS} more</span>
                      <span className="hidden group-open:inline">Show less</span>
                    </summary>
                    <ul className="mt-3 space-y-2.5 leading-relaxed text-muted">
                      {job.bullets.slice(VISIBLE_BULLETS).map((b) => (
                        <Bullet key={b} text={b} />
                      ))}
                    </ul>
                  </details>
                )}

                {job.tech && job.tech.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Technologies used at ${job.company}`}>
                    {job.tech.map((t) => (
                      <TechBadge key={t} name={t} size="sm" />
                    ))}
                  </ul>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
