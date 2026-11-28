# CLAUDE.md

Personal portfolio site for Meet Patel (Data Engineer). Built from the LinkedIn
export at `docs/linkedin.pdf` (git-ignored: it contains private contact details).

## Original brief

1. **Organize**: LinkedIn PDF at `docs/linkedin.pdf`; git repo; `.gitignore`
   (node_modules, .next, out, .env*); this file records the brief.
2. **Data**: all personal data lives in `src/data/profile.ts` (typed).
   Components read only from that file. No personal details hard-coded anywhere else.
3. **Site**: Next.js (App Router) + TypeScript + Tailwind CSS (static export until the AI assistant; now a standard Vercel deployment).
   Sections: Hero (name, title, CTAs) → About → Experience timeline → Projects
   cards → Skills → Education → Contact (email, LinkedIn, GitHub) + Resume download.
   Responsive, dark/light mode, subtle animations, clean modern design.
   Accessible (semantic HTML, alt text, keyboard nav, contrast). SEO: title, meta
   description, Open Graph image, favicon, sitemap. Target Lighthouse 90+ everywhere.
4. **Local**: `npm run dev` serves on http://localhost:3000; `npm run build` must pass.
5. **Release prep**: config for Vercel (GitHub Pages dropped: it can't run the chat API). Do not deploy without asking. README with
   screenshot, features, tech stack, setup, "Use this template with your own data".
   MIT LICENSE. `src/data/profile.example.ts` with placeholder data.

## Rules

- Plan first; work in small steps; commit after each finished section.
- Ask before adding any dependency beyond Next/React/Tailwind/TypeScript/ESLint.
- Never push to GitHub (or deploy) without asking.

## Decisions (confirmed by owner)

- **Projects**: section exists but is hidden when `profile.projects` is empty.
- **Phone**: never shown on the public site (not stored in profile.ts).
- **Resume**: `/resume` page generated from `profile.ts` (print-friendly, "Print / Save as PDF").
  Replaced the earlier `public/resume.pdf` button. Never serve the LinkedIn PDF.
- **Routes**: the home page lives in the `src/app/(site)` route group (its layout adds header/footer);
  `/resume` has its own chrome-free layout. Résumé sheet uses fixed light colours (paper), not theme tokens.
- **Site URL**: `NEXT_PUBLIC_SITE_URL`, falling back to `http://localhost:3000`.
  Documented in `.env.example` and README.
- **AI assistant** ("Ask about Meet"): `/api/chat` calls `claude-sonnet-5-5` with `ANTHROPIC_API_KEY`
  (server-only, `.env.local` / Vercel env). Answers only from `profile.ts` (`src/lib/assistant.ts`).
  Never use a `NEXT_PUBLIC_` key. Phase plan for this feature: 1 assistant, 2 security hardening
  (required before deploy), 3 audit, 4 projects/extras, 5 polish/tests/CI, 6 deploy, 7 LinkedIn post.
- Never commit `.env*` (except `.env.example`), PDFs, `.idea/` or `docs/linkedin-post/`.
- **Headline**: hero shows "Data Engineer"; experience shows "Data Engineer at Teresa Pharma LLC".
- Section with no data (e.g. certifications) is hidden.
- **Education**: not shown on the home page (`hiddenSections: ["education"]` in profile.ts); still on `/resume`
  and known to the assistant. Certifications would render inside that hidden section, so unhide it if any are added.
- No animation/theme libraries: theme toggle and reveal animations are hand-written;
  animations respect `prefers-reduced-motion`.

## Working notes

- Next.js 16 — APIs differ from older versions; read `node_modules/next/dist/docs/`
  before using an unfamiliar API (see AGENTS.md).
- Commands: `npm run dev` (port 3000), `npm run build`, `npm start` (serves the build), `npm run lint`, `npm test` (Vitest).
- Tests (`tests/`, Vitest + Testing Library + jsdom) never hit the network: the Anthropic SDK is mocked,
  rate limits use the in-memory limiter. CI (`.github/workflows/ci.yml`, Node 22) runs lint, test, build.
- npm 11.3 crashes (`edgesOut`) resolving Vitest 5's optional peers; adding test packages needs
  `npm i -D --legacy-peer-deps …` (plain `npm ci` from the lockfile works).
- Metadata routes (og-image, favicons, sitemap, robots) keep `export const dynamic = "force-static"`
  so they are prerendered; only `/api/chat` is dynamic.
- OG image and favicons are route handlers in folders named `*.png` so the exported
  files have a real extension (static hosts infer content-type from it).
- Absolute URLs use `siteUrl` (`src/lib/site.ts`).
- Above-the-fold content must not depend on JS to become visible (LCP). Use the
  CSS `.rise` animation in the hero; `data-reveal` only below the fold.
- Keep the tokens in `globals.css` at WCAG AA contrast in both themes.
- Never put `backdrop-filter` (Tailwind `backdrop-blur`) on elements that sit over
  the animated hero background: re-blurring every frame cost ~6.5 s of mobile TBT.
- Infinite decorative animations must be listed in the reduced-motion block in
  `globals.css` (`animation: none`); shortening the duration alone makes loops flicker.
- Brand logos: paths copied from simple-icons (CC0) into `TechLogos.tsx`, rendered
  once as an SVG sprite; skill → logo/icon mapping lives in `src/lib/tech.ts`.
- Running `npm run build` while `npm run dev` is up can leave the browser with new markup
  but stale CSS. After building, restart the dev server (`rm -rf .next`) and hard-refresh.
- Profile photo: original lives in `assets/` (git-ignored, never deployed);
  `scripts/optimize-photo.sh` makes `public/images/profile-{192,384,640}.webp` + `profile-og.jpg`.
  `next/image` uses the custom loader `src/lib/imageLoader.ts`; its widths must match
  `images.imageSizes` + `deviceSizes` in next.config.ts and the script.
- The published photo is mirrored (faces left, toward the hero text): regenerate with
  `scripts/optimize-photo.sh assets/profile-mirrored.png` (made via `sips --flip horizontal`).
- Chat security (Phase 2): checks in `src/app/api/chat/route.ts` run cheapest-first (origin,
  content type, 16 KB body, honeypot, validation, rate limit). Rate limits live in
  `src/lib/security/rateLimit.ts` (Upstash; fail closed on Vercel, in-memory locally).
  Security headers + CSP are in next.config.ts; keep chat output rendered as text, never HTML.
