import { profile } from "@/data/profile";
import { Section } from "../Section";
import { Tag } from "../Tag";

export function Skills({ index }: { index: number }) {
  return (
    <Section id="skills" title="Skills" index={index}>
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.skills.map((group) => (
          <div key={group.category} data-reveal className="rounded-2xl border border-line p-6">
            <h3 className="font-semibold text-fg">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((s) => (
                <Tag key={s} accent>
                  {s}
                </Tag>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
