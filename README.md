# Meet Patel — Portfolio

Personal portfolio website: a fast, accessible, single-page site built with
Next.js and Tailwind CSS and exported as plain static files.

All content comes from one typed data file, so you can **reuse it as a
template** by swapping in your own data ([see below](#use-this-template-with-your-own-data)).

| Light | Dark |
| --- | --- |
| ![Portfolio home page, light theme](docs/screenshot-light.png) | ![Portfolio home page, dark theme](docs/screenshot-dark.png) |

## Features

- **Data-driven**: every piece of content lives in [`src/data/profile.ts`](src/data/profile.ts). Components contain no personal details.
- **Sections**: Hero with call-to-action buttons, About with headline stats, Experience timeline, Projects cards, Skills, Education and Certifications, Contact.
- **Hides what you don't use**: sections with no data (e.g. no projects yet) are left out of the page and the navigation. The résumé buttons appear only when `public/resume.pdf` exists.
- **Dark and light mode**: follows the OS setting by default and remembers a manual choice. The theme is set before the first paint, so pages never flash the wrong colours.
- **Techy visual design**: cyan → violet palette, Space Grotesk headings with JetBrains Mono labels, an animated hero background (drifting glow, grid and "data pipeline" packets), icons for every section, and skill badges with tech logos.
- **Subtle animations**: CSS hero entrance, staggered scroll-reveal, hover lift on cards, badges and buttons, and a reading-progress bar. Every animation stops completely for users who prefer reduced motion.
- **Accessible**: semantic landmarks, skip link, keyboard-operable mobile menu, visible focus styles, WCAG AA contrast in both themes.
- **SEO**: title and meta description, canonical URL, Open Graph and Twitter cards with a generated 1200×630 image, favicons, `sitemap.xml`, `robots.txt`, and schema.org `Person` JSON-LD.
- **Fast**: static HTML with no runtime server. Job durations for current roles update in the visitor's browser, so they stay accurate between deploys.
- **Lighthouse 100 / 100 / 100 / 100** (Performance, Accessibility, Best Practices, SEO) on mobile and desktop, measured against a local production build served with gzip.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, `output: "export"`)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [`next/og`](https://nextjs.org/docs/app/api-reference/functions/image-response) for the Open Graph image and favicons
- [`next/font`](https://nextjs.org/docs/app/api-reference/components/font) with self-hosted Geist fonts
- Fonts: [Geist](https://vercel.com/font), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), all via `next/font`
- Tech logos: a few paths copied from [Simple Icons](https://simpleicons.org) (CC0) into `src/components/TechLogos.tsx`
- No UI, icon, animation or theme libraries: everything else is hand-written.

## Getting started

Requirements: **Node.js 20.9 or newer** and npm.

```bash
git clone <this-repo-url> portfolio
cd portfolio
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload at http://localhost:3000 |
| `npm run build` | Production build: writes the static site to `out/` |
| `npm run lint` | ESLint |

To preview the production build, serve the `out/` folder with any static file
server, e.g. `python3 -m http.server 3000 -d out`.

### Environment variables

Copy [`.env.example`](.env.example) to `.env.local`. Both values are read at **build** time.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used for canonical links, Open Graph tags, sitemap and robots.txt. No trailing slash. For a GitHub Pages project site, include the repo path: `https://<user>.github.io/<repo>`. | `http://localhost:3000` |
| `NEXT_PUBLIC_BASE_PATH` | Only for GitHub Pages **project** sites: the repo path, e.g. `/portfolio`. Leave empty elsewhere. | empty |

## Use this template with your own data

1. **Fork or clone** this repository.
2. **Replace the data**: copy the placeholder file over the real one, then edit it:
   ```bash
   cp src/data/profile.example.ts src/data/profile.ts
   ```
   Every field is typed and documented in [`src/data/types.ts`](src/data/types.ts), so your editor will flag anything missing or misspelled. Dates use `"YYYY-MM"`; set `end: null` for a current role.
3. **Add your photo** (optional): run
   ```bash
   scripts/optimize-photo.sh path/to/your-photo.jpg
   ```
   It writes small WebP sizes (192/384/640 px) and a JPEG for the social card to `public/images/` (needs `cwebp`: `brew install webp`). Then set `photo: "/images/profile.webp"` in `profile.ts`. Without a photo, the hero and social card simply show text only.
4. **Add your résumé** (optional): save it as `public/resume.pdf`. If you skip this, the download buttons don't appear.
5. **Change the colours** (optional): edit the tokens at the top of [`src/app/globals.css`](src/app/globals.css). Each theme has `--accent` and `--accent-2` gradient colours; keep both at 4.5:1 contrast or better against `--bg` and `--surface`.
   Skill badges pick a logo or icon automatically from the skill name (see [`src/lib/tech.ts`](src/lib/tech.ts)); to add a brand logo, copy its path from [Simple Icons](https://simpleicons.org) into `TechLogos.tsx` and map it in `tech.ts`.
6. **Update [`LICENSE`](LICENSE)** with your own name.
7. Run `npm run dev` to check it, then deploy.

The favicon (your initials), Open Graph image, page title, sitemap and
structured data are all generated from `profile.ts`. There is nothing else to edit.

## Deployment

`npm run build` produces a fully static site in `out/`, which any static host can serve.

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new). The Next.js framework preset is detected automatically.
2. Add the environment variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-project.vercel.app` or your custom domain).
3. Deploy.

### GitHub Pages

A ready-made workflow is in [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

1. Push the repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Go to **Actions → Deploy to GitHub Pages → Run workflow**.

The workflow detects the right base path and site URL on its own: `/` for a
`<user>.github.io` repo, `/<repo>` for any other. For a custom domain, add a
repository variable `SITE_URL` (Settings → Secrets and variables → Actions →
Variables). The workflow runs only when started by hand; to deploy on every
push to `main`, uncomment the `push` trigger in the workflow file.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # <html>, metadata, theme script, header/footer
│   ├── page.tsx                # composes the sections + JSON-LD
│   ├── globals.css             # design tokens, animations
│   ├── og-image.png/route.tsx  # Open Graph image (built at build time)
│   ├── favicon.png/ …          # favicons from your initials
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── sections/               # Hero, About, Experience, Projects, Skills, Education, Contact
│   └── …                       # Header, ThemeToggle, MobileNav, Section, Icons, …
├── data/
│   ├── types.ts                # the Profile type
│   ├── profile.ts              # ← your content
│   └── profile.example.ts      # placeholder content for template users
└── lib/                        # dates, site URL, section visibility helpers
```

## License

[MIT](LICENSE) © 2026 Meet Patel
