import { profile } from "@/data/profile";
import { Section } from "../Section";

export function About({ index }: { index: number }) {
  const { summary, highlights } = profile;

  return (
    <Section id="about" title="About" index={index}>
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-3">
          {summary.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>

        {highlights && highlights.length > 0 && (
          <dl className="grid gap-4 sm:grid-cols-3 md:col-span-2 md:grid-cols-1">
            {highlights.map((h) => (
              <div
                key={h.label}
                data-reveal
                className="flex flex-col-reverse rounded-2xl border border-line bg-surface p-5"
              >
                <dt className="mt-1 text-sm text-muted">{h.label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-accent">{h.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}
