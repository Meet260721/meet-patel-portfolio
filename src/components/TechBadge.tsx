import type { CSSProperties } from "react";
import { techVisual } from "@/lib/tech";
import { LOGOS } from "./TechLogos";

/** Brand logo (via the page's SVG sprite) or a generic icon for a tech name. */
export function TechMark({ name, size = 16 }: { name: string; size?: number }) {
  const v = techVisual(name);
  if (v.kind === "icon") {
    return <v.Icon width={size} height={size} className="shrink-0 text-accent" />;
  }
  const logo = LOGOS[v.slug];
  const style = {
    "--logo-light": logo.light ?? logo.color,
    "--logo-dark": logo.dark ?? logo.color,
  } as CSSProperties;
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false" className="tech-logo shrink-0" style={style}>
      <use href={`#logo-${v.slug}`} />
    </svg>
  );
}

/**
 * Skill pill with a logo. `size="sm"` is the compact variant used for
 * per-role tech lists. Renders an <li>; wrap in a <ul>.
 */
export function TechBadge({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <li className={size === "sm" ? "badge badge-sm" : "badge"}>
      <TechMark name={name} size={size === "sm" ? 13 : 16} />
      {name}
    </li>
  );
}
