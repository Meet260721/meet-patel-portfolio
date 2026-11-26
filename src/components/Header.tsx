import { profile } from "@/data/profile";
import { initials } from "@/lib/initials";
import { sections } from "@/lib/sections";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-accent px-4 py-2 font-medium text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="group flex items-center gap-2.5 font-display font-semibold text-fg">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-medium text-on-accent transition-transform group-hover:rotate-[-6deg]"
            >
              {initials(profile.name)}
            </span>
            <span className="transition-colors group-hover:text-accent">{profile.name}</span>
          </a>

          <div className="flex items-center gap-1">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="relative rounded-full px-3 py-2 text-sm text-muted transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-fg hover:after:scale-x-100"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
            <MobileNav items={sections} />
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>
    </>
  );
}
