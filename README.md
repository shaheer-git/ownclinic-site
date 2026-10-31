# ownclinic-site

The marketing site for **OwnClinic**, clinic management software made in Bangalore. It is a static site, kept separate from the app repository.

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
| `src/config/business.ts` | Business details and feature-ready switches |
| `src/data/` | Page copy: `site.ts`, `content.ts`, `pricing.ts`, `visit-steps.ts`, `roles.ts` |
| `src/i18n/kn.ts` | Kannada sample prescription for native-speaker review (the site itself is English only) |
| `src/styles/global.css` | Brand tokens and component styles |
| `public/favicon.svg` | Favicon, copied from the app repo |

## Before launch

Everything lives in `src/config/business.ts`. An empty value hides that item, and `npm run build` warns about what is missing.

- Fill in the business name, address, hours, WhatsApp, phone, email, app URL, domain, Plausible ID and founders (photos as WebP in `public/founders/`).
- Set `ready.kannada`, `ready.liveQueue` and `ready.multiCounter` to true when each works in the app. That removes the "Coming soon" labels, and `ready.kannada` also removes the Kannada pack from the roadmap.
- Confirm the plan limits in `src/data/pricing.ts`; they are proposed values.
- Have a native speaker review `src/i18n/kn.ts`.
- Have a lawyer review the legal pages, then remove the draft label (`draft={false}` in each page).
- Demo booking needs the WhatsApp number: the form opens WhatsApp with the details filled in, and nothing is stored on the site.

## Content rules

- The product name is always `OwnClinic`.
- Features that are not in the first release are labelled "Coming soon".
- No invented customer counts, ratings or testimonials. Hero numbers are target times.
- Mockup names and numbers are sample data, never real patients.
- Don't state as live anything that needs `ready` switched on. Check GST rates and WhatsApp costs when they change.
