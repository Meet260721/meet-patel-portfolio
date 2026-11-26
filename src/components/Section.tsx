import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** Small label above the heading, e.g. "01". */
  index?: number;
  children: ReactNode;
}

/** A page section with an accessible, linkable heading. */
export function Section({ id, title, index, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div data-reveal>
          {index !== undefined && (
            <p className="font-mono text-sm text-accent" aria-hidden="true">
              {String(index).padStart(2, "0")}
            </p>
          )}
          <h2 id={headingId} className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
