import { profile } from "@/data/profile";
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
      <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a
            href="#top"
            className="font-semibold tracking-tight text-fg transition-colors hover:text-accent"
          >
            {profile.name}
          </a>

          <div className="flex items-center gap-1">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-fg"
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
      </header>
    </>
  );
}
