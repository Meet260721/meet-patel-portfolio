import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { categoryIcon } from "@/lib/tech";
import { LayersIcon } from "../Icons";
import { Section } from "../Section";
import { TechBadge } from "../TechBadge";

export function Skills({ index }: { index: number }) {
  return (
    <Section id="skills" title="Skills" index={index} icon={LayersIcon}>
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.skills.map((group, i) => {
          const Icon = categoryIcon(group.category);
          return (
            <div
              key={group.category}
              data-reveal
              style={{ "--d": i % 2 } as CSSProperties}
              className="card card-hover p-6"
            >
              <h3 className="flex items-center gap-2.5 text-base font-semibold text-fg">
                <Icon width={18} height={18} className="text-accent" />
                {group.category}
                <span className="ml-auto font-mono text-xs font-normal text-muted">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <TechBadge key={s} name={s} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
