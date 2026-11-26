import { profile } from "@/data/profile";
import { formatRange } from "@/lib/dates";
import { Duration } from "../Duration";
import { Section } from "../Section";
import { Tag } from "../Tag";

export function Experience({ index }: { index: number }) {
  return (
    <Section id="experience" title="Experience" index={index}>
      <ol className="relative space-y-12 border-l border-line pl-8 sm:pl-10">
        {profile.experience.map((job, i) => {
          const current = job.end === null;
          return (
            <li key={`${job.company}-${job.start}`} data-reveal className="relative">
              {/* timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(2rem+6.5px)] top-1.5 h-3 w-3 rounded-full ring-4 ring-bg sm:-left-[calc(2.5rem+6.5px)] ${
                  current ? "bg-accent" : "bg-line"
                }`}
              />

              <h3 className="text-xl font-semibold text-fg">
                {job.role} <span className="text-muted">at</span>{" "}
                <span className="text-accent">{job.company}</span>
              </h3>

              <p className="mt-1 flex flex-wrap gap-x-2 text-sm text-muted">
                <time dateTime={job.start}>{formatRange(job.start, job.end)}</time>
                <span aria-hidden="true">·</span>
                <Duration id={`duration-${i}`} start={job.start} end={job.end} />
                {job.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                  </>
                )}
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {job.tech && job.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies used at ${job.company}`}>
                  {job.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
