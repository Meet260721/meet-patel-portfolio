import type { ReactNode } from "react";

/** Pill used for skills and tech stacks. `accent` = tinted, otherwise neutral. */
export function Tag({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <li
      className={
        accent
          ? "rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent"
          : "rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted"
      }
    >
      {children}
    </li>
  );
}
