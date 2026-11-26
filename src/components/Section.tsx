import type { ComponentType, ReactNode, SVGProps } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** Position among visible sections, shown as "01". */
  index?: number;
  /** Decorative icon shown in the heading tile. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  children: ReactNode;
}

/** A page section with an accessible, linkable heading and consistent spacing. */
export function Section({ id, title, index, icon: Icon, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div data-reveal className="flex items-center gap-4">
          {Icon && (
            <span className="icon-tile shrink-0" aria-hidden="true">
              <Icon width={20} height={20} />
            </span>
          )}
          <div>
            {index !== undefined && (
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted" aria-hidden="true">
                <span className="text-accent">{String(index).padStart(2, "0")}</span>
                <span className="mx-1.5">/</span>
                {id}
              </p>
            )}
            <h2 id={headingId} className="text-3xl font-bold text-fg sm:text-4xl">
              {title}
            </h2>
          </div>
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
