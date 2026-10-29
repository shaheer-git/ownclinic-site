# ownclinic-site

The marketing site for **ownclinic**, clinic software for Indian clinics and polyclinics. It is a single static landing page, kept separate from the app repository.

## Stack

- Astro 7 (static output, no client framework)
- Tailwind CSS 4, with the ownclinic brand tokens from the app's `03-design-system.md` in `src/styles/global.css`
- Plus Jakarta Sans, Noto Sans Tamil and Noto Sans Devanagari, self-hosted through Fontsource (no third-party font requests)
- One small script, `src/scripts/tabs.ts`, for the visit walkthrough and the role switcher (accessible tabs; every panel shows without JavaScript)
- GSAP 3 with ScrollTrigger in `src/scripts/motion.ts`: a short hero entrance, sections fading up on scroll, the dashboard bars growing, and a fade when a tab changes

## Motion rules

- No page loader. Content is only hidden for animation when the visitor allows motion, and `Base.astro` shows it again if the motion script has not started within 3 seconds.
- Everything runs inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, so visitors who turn off motion see the page without animation.
- Animate `opacity` and transforms only. Mark new content with `data-reveal` (scroll) or `data-hero` (on load).

## Commands

Requires Node.js 22.23.4 or later.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run check` | Type-check Astro and TypeScript files |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Where things live

| Path | Contents |
| --- | --- |
| `src/pages/index.astro` | The page: section order |
| `src/components/` | One component per section, plus `Icon` and `BrandMark` |
| `src/data/` | All page copy: `site.ts` (contact, links), `content.ts`, `visit-steps.ts`, `roles.ts` |
| `src/styles/global.css` | Brand tokens and component styles |
| `public/favicon.svg` | Favicon, copied from the app repo |

## Before launch

Replace every `[BRACKETED]` placeholder and `TODO`:

- `src/data/site.ts`: app sign-in URL, WhatsApp demo link, phone and email
- `src/data/content.ts`: pilot offer, and the FAQ answers marked `[CONFIRM ...]` or `[YOUR ...]` (pricing, message credits, data import, hosting region, data export). Answers with a placeholder are left out of the FAQ structured data until filled in.
- `src/components/Features.astro`: sample clinic name and doctor registration number in the mockups, dashboard figures
- `src/components/Footer.astro`: privacy policy, terms and DPDP pages
- `astro.config.mjs`: production domain (`SITE_URL`)

## Content rules

- The product name is always `ownclinic`, lowercase, never translated.
- Features that are not in the first release are labelled "Coming soon".
- No invented customer counts, ratings or testimonials. Hero numbers are the Phase 1 acceptance targets.
- Mockup names and numbers are sample data, never real patients.
