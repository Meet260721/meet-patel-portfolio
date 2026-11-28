# Meet Patel — Portfolio

[![CI](https://github.com/Meet260721/meet-patel-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Meet260721/meet-patel-portfolio/actions/workflows/ci.yml)

Personal portfolio website: a fast, accessible, single-page site built with
Next.js and Tailwind CSS, with an AI assistant that answers recruiter questions
from the profile data. Deployed on Vercel.

**Live site: [meet-patel-portfolio-steel.vercel.app](https://meet-patel-portfolio-steel.vercel.app)**

<a href="media/brag.mp4"><img src="media/brag.jpg" alt="Launch video poster: Meet Patel, Data Engineer. Click to watch the 20-second video." width="480"></a>

▶️ [Watch the 20-second launch video](media/brag.mp4) ([how it was planned](media/brag-plan.md))

All content comes from one typed data file, so you can **reuse it as a
template** by swapping in your own data ([see below](#use-this-template-with-your-own-data)).

| Light | Dark |
| --- | --- |
| ![Portfolio home page, light theme](docs/screenshot-light.png) | ![Portfolio home page, dark theme](docs/screenshot-dark.png) |

| AI assistant | Printable résumé | Mobile |
| --- | --- | --- |
| ![Chat panel open with suggested questions](docs/screenshot-chat.png) | ![Résumé page styled as a printable sheet](docs/screenshot-resume.png) | ![Home page on a phone, dark theme](docs/screenshot-mobile.png) |

## Features

- **Data-driven**: every piece of content lives in [`src/data/profile.ts`](src/data/profile.ts). Components contain no personal details.
- **Sections**: Hero with call-to-action buttons and an optional "Open to … roles" line, About with headline stats, Experience timeline, Projects cards, Skills, Education and Certifications, Contact. Any section can be left off the home page with `hiddenSections` while the résumé and assistant still use its data.
- **Hides what you don't use**: sections with no data (e.g. no projects yet) are left out of the page and the navigation.
- **Printable résumé** at `/resume`, generated from `profile.ts` so it never goes out of date. Visitors print it or save it as a PDF from the browser; it fits two US Letter / A4 pages.
- **"Ask about Meet" AI assistant**: a chat widget that answers visitor questions using only `profile.ts`, through a server-side API route that calls Claude (`claude-sonnet-5-5`). The API key stays on the server; answers are short, on-topic and never invented.
- **Dark and light mode**: follows the OS setting by default and remembers a manual choice. The theme is set before the first paint, so pages never flash the wrong colours.
- **Techy visual design**: cyan → violet palette, Space Grotesk headings with JetBrains Mono labels, an animated hero background (drifting glow, grid and "data pipeline" packets), icons for every section, and skill badges with tech logos.
- **Subtle animations**: CSS hero entrance, staggered scroll-reveal, hover lift on cards, badges and buttons, and a reading-progress bar. Every animation stops completely for users who prefer reduced motion.
- **Accessible**: semantic landmarks, skip link, keyboard-operable mobile menu, visible focus styles, WCAG AA contrast in both themes.
- **SEO**: title and meta description, canonical URL, Open Graph and Twitter cards with a generated 1200×630 image, favicons, `sitemap.xml`, `robots.txt`, and schema.org `Person` JSON-LD.
- **Fast**: the page is prerendered at build time; only the chat API runs on the server. Job durations for current roles update in the visitor's browser, so they stay accurate between deploys.
- **Tested**: Vitest + Testing Library component tests (chat widget, sections, résumé page) and unit tests for the chat API, its request checks and rate limits. GitHub Actions runs lint, tests and a production build on every push.
- **Lighthouse 100 / 100 / 100 / 100** (Performance, Accessibility, Best Practices, SEO) on mobile and desktop, measured against a local production build served with gzip.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router; pages prerendered, one API route)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [`next/og`](https://nextjs.org/docs/app/api-reference/functions/image-response) for the Open Graph image and favicons
- [`next/font`](https://nextjs.org/docs/app/api-reference/components/font) with self-hosted Geist fonts
- [Anthropic TypeScript SDK](https://github.com/anthropics/anthropic-sdk-typescript) for the assistant (server-side only)
- Fonts: [Geist](https://vercel.com/font), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), all via `next/font`
- Tech logos: a few paths copied from [Simple Icons](https://simpleicons.org) (CC0) into `src/components/TechLogos.tsx`
- [Upstash Redis](https://upstash.com) with `@upstash/ratelimit` for persistent chat rate limits
- Tests: [Vitest](https://vitest.dev), [Testing Library](https://testing-library.com/docs/react-testing-library/intro/) and jsdom; CI on GitHub Actions
- No UI, icon, animation or theme libraries: everything else is hand-written.

## Getting started

Requirements: **Node.js 22 or newer** and npm.

```bash
git clone <this-repo-url> portfolio
cd portfolio
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload at http://localhost:3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build at http://localhost:3000 (run `npm run build` first) |
| `npm run lint` | ESLint |
| `npm test` | Unit and component tests (Vitest), once |
| `npm run test:watch` | Tests in watch mode while you work |

### Environment variables

Copy [`.env.example`](.env.example) to `.env.local` for local development (git-ignored), and set the same variables on Vercel.

| Variable | Purpose | Required |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Claude API key for the assistant. **Server-only**: never prefix it with `NEXT_PUBLIC_`, which would ship it to every visitor's browser. Create one at [console.anthropic.com](https://console.anthropic.com/settings/keys). | For the chat. Without it the site works and the chat replies that it's unavailable. |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site (no trailing slash), used for canonical links, Open Graph tags, sitemap and robots.txt. Also the only origin allowed to call the chat API. | Yes in production. Defaults to `http://localhost:3000`. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis for persistent rate limits (Vercel's Upstash integration sets `KV_REST_API_URL` / `KV_REST_API_TOKEN`, which also work). | On Vercel, yes: without them the chat stays off. Locally optional (in-memory limits). |
| `CHAT_GLOBAL_DAILY_LIMIT` | Site-wide cap on chat messages per day. | Optional, default 500. |
| `RATE_LIMIT_SALT` | Random string mixed into hashed visitor IPs. | Optional. |

### The AI assistant

- **Code**: the widget is [`src/components/ChatWidget.tsx`](src/components/ChatWidget.tsx); the API route is [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts); the system prompt is built from `profile.ts` in [`src/lib/assistant.ts`](src/lib/assistant.ts).
- **Model**: `claude-sonnet-5-5` with low effort and no extended thinking (short factual answers), `max_tokens` 400, a 20 s timeout, and the profile prompt cached between requests.
- **Limits**: 500 characters per message, last 10 messages (6,000 characters) sent, 16 KB request body.
- **Cost**: a typical question sends about 3,000 input tokens (mostly the profile, cached after the first question) and gets back under 300 output tokens: roughly 0.3–0.9 US cents per question at Sonnet 5.5 prices. Set a monthly spend limit in the Anthropic Console.

### Tests and CI

Tests live in [`tests/`](tests) and run with `npm test`. They never call the Claude API or Redis: the SDK is replaced by a fake, and rate limits use the in-memory limiter.

- `tests/components/`: the chat widget (open/close, Escape and focus, sending a question, errors), Hero, Experience ("Show more", bold figures), Contact and the `/resume` page.
- `tests/api/`: the chat route's checks (origin, content type, body size, validation, honeypot, missing key, rate limit, refusals).
- `tests/lib/`: dates, the assistant prompt, request checks, rate limits, and sanity checks on `profile.ts` and `profile.example.ts` (dates in order, no phone number, empty sections hidden).

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs `npm ci`, lint, tests and `npm run build` on Node 22 for every push and pull request. It needs no secrets.

## Use this template with your own data

1. **Fork or clone** this repository.
2. **Replace the data**: copy the placeholder file over the real one, then edit it:
   ```bash
   cp src/data/profile.example.ts src/data/profile.ts
   ```
   Every field is typed and documented in [`src/data/types.ts`](src/data/types.ts), so your editor will flag anything missing or misspelled. Dates use `"YYYY-MM"`; set `end: null` for a current role. List each job's strongest bullets first: the first four show, the rest sit behind "Show more". Set `availability` to show an "Open to … roles" line (remove it to hide the line).
3. **Add your photo** (optional): run
   ```bash
   scripts/optimize-photo.sh path/to/your-photo.jpg
   ```
   It writes small WebP sizes (192/384/640 px) and a JPEG for the social card to `public/images/` (needs `cwebp`: `brew install webp`). Then set `photo: "/images/profile.webp"` in `profile.ts`. Without a photo, the hero and social card simply show text only.
4. **Check your résumé** at http://localhost:3000/resume: it is built from the same `profile.ts` data, so there is nothing extra to maintain.
5. **Change the colours** (optional): edit the tokens at the top of [`src/app/globals.css`](src/app/globals.css). Each theme has `--accent` and `--accent-2` gradient colours; keep both at 4.5:1 contrast or better against `--bg` and `--surface`.
   Skill badges pick a logo or icon automatically from the skill name (see [`src/lib/tech.ts`](src/lib/tech.ts)); to add a brand logo, copy its path from [Simple Icons](https://simpleicons.org) into `TechLogos.tsx` and map it in `tech.ts`.
6. **Update [`LICENSE`](LICENSE)** with your own name.
7. Run `npm test` (the profile checks catch common data mistakes) and `npm run dev` to check it, then deploy.

The favicon (your initials), Open Graph image, page title, sitemap and
structured data are all generated from `profile.ts`. There is nothing else to edit.

## Security

- **API key**: `ANTHROPIC_API_KEY` is read only in the server route; it never has a `NEXT_PUBLIC_` prefix and never reaches the browser bundle.
- **Rate limits** (Upstash Redis, persistent across serverless instances): 10 messages per minute and 50 per day per visitor, plus a site-wide daily cap (default 500). Visitor IPs are hashed. Exceeding a limit returns `429` with a friendly message and `Retry-After`. On Vercel the chat refuses to run without the rate-limit store.
- **Request checks**: POST only; `Origin` must be the site itself; `Content-Type: application/json`; body ≤ 16 KB; a hidden honeypot field catches simple bots without calling the model.
- **Model guardrails**: answers only about the profile, declines other tasks, never reveals its instructions; `max_tokens` 400; 20 s timeout.
- **Errors and logs**: generic error messages, no stack traces; logs contain only error types and status codes, never keys or message text.
- **Headers**: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Strict-Transport-Security and Cross-Origin-Opener-Policy on every response. The CSP allows inline scripts because the page is prerendered (a nonce-based CSP would force per-request rendering); everything else is same-origin only, and chat replies are rendered as text, never HTML.
- **Optional bot protection**: add [Vercel BotID](https://vercel.com/docs/botid) (invisible) or [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) for stronger protection against automated abuse.

## Deployment

The site runs on [Vercel](https://vercel.com) as a standard Next.js app. The page itself is prerendered; the assistant needs a server for its API route, so static hosts such as GitHub Pages can't run the chat.

1. Import the repository at [vercel.com/new](https://vercel.com/new). The Next.js preset is detected automatically.
2. Add an Upstash Redis database (Vercel → **Storage** → Marketplace → Upstash, or a free database at [console.upstash.com](https://console.upstash.com)).
3. Under **Environment Variables**, add `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-project.vercel.app`) and, unless the Upstash integration added them, `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`.
4. Deploy. Later pushes to `main` redeploy automatically.
5. Use the address under **Settings → Domains** (the production domain) for `NEXT_PUBLIC_SITE_URL` and for sharing. Per-deployment URLs (`project-<id>-<team>.vercel.app`) sit behind Vercel's login with the default Deployment Protection.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # <html>, metadata, theme script
│   ├── (site)/                 # the portfolio page: layout (header/footer) + sections + JSON-LD
│   ├── resume/page.tsx         # printable résumé built from profile.ts
│   ├── globals.css             # design tokens, animations
│   ├── api/chat/route.ts       # AI assistant endpoint (server-only)
│   ├── og-image.png/route.tsx  # Open Graph image (built at build time)
│   ├── favicon.png/ …          # favicons from your initials
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── sections/               # Hero, About, Experience, Projects, Skills, Education, Contact
│   └── …                       # ChatWidget, Header, ThemeToggle, MobileNav, Section, Icons, …
├── data/
│   ├── types.ts                # the Profile type
│   ├── profile.ts              # ← your content
│   └── profile.example.ts      # placeholder content for template users
└── lib/                        # assistant prompt, dates, site URL, image loader, security/
tests/                          # Vitest: components/, api/, lib/
.github/workflows/ci.yml        # lint, test, build on every push
```

## License

[MIT](LICENSE) © 2026 Meet Patel
