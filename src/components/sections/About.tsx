import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { UserIcon } from "../Icons";
import { Section } from "../Section";

export function About({ index }: { index: number }) {
  const { summary, highlights } = profile;

  return (
    <Section id="about" title="About" index={index} icon={UserIcon}>
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-3">
          {summary.map((p, i) => (
            <p key={p} data-reveal style={{ "--d": i } as CSSProperties}>
              {p}
            </p>
          ))}
        </div>

        {highlights && highlights.length > 0 && (
          <dl className="grid gap-4 sm:grid-cols-3 md:col-span-2 md:grid-cols-1">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                data-reveal
                style={{ "--d": i + 1 } as CSSProperties}
                className="card card-hover relative flex flex-col-reverse overflow-hidden p-5"
              >
                {/* accent edge */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-accent to-accent-2"
                />
                <dt className="mt-1 text-sm text-muted">{h.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight">
                  <span className="text-gradient">{h.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}
