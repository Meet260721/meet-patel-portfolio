import { profile } from "@/data/profile";
import { formatMonth, formatYear } from "@/lib/dates";
import { ExternalIcon } from "../Icons";
import { Section } from "../Section";

export function Education({ index }: { index: number }) {
  const { education, certifications } = profile;

  return (
    <Section id="education" title="Education" index={index}>
      {education.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2">
          {education.map((e) => (
            <li key={`${e.school}-${e.start}`} data-reveal className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-sm text-muted">
                <time dateTime={e.start}>{formatYear(e.start)}</time>
                {" – "}
                <time dateTime={e.end}>{formatYear(e.end)}</time>
              </p>
              <h3 className="mt-2 text-lg font-semibold text-fg">{e.school}</h3>
              <p className="mt-1 text-muted">
                {e.degree}, {e.field}
              </p>
              {e.location && <p className="mt-1 text-sm text-muted">{e.location}</p>}
            </li>
          ))}
        </ul>
      )}

      {certifications.length > 0 && (
        <div className="mt-12">
          <h3 data-reveal className="text-xl font-semibold text-fg">
            Certifications
          </h3>
          <ul className="mt-6 divide-y divide-line rounded-2xl border border-line">
            {certifications.map((c) => (
              <li key={c.name} data-reveal className="flex flex-wrap items-baseline justify-between gap-2 p-5">
                <div>
                  <p className="font-medium text-fg">
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                        {c.name}
                        <ExternalIcon width={14} height={14} />
                        <span className="sr-only">(opens in new tab)</span>
                      </a>
                    ) : (
                      c.name
                    )}
                  </p>
                  <p className="text-sm text-muted">{c.issuer}</p>
                </div>
                {c.date && (
                  <time dateTime={c.date} className="font-mono text-sm text-muted">
                    {formatMonth(c.date)}
                  </time>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
