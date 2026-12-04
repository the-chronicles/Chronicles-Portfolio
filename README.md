# Chronicles — portfolio

Personal portfolio for Oluwaseun Akeredolu (Chronicles), built with Next.js, GSAP and Lenis.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit the content

Everything the site says is in `src/data/content.ts`: name, links, facts, stack, apps, websites,
experience and services. The three featured case studies live in `src/components/plates/`.

## How the motion works

- `src/components/SmoothScroll.tsx` — Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
- `src/components/Motion.tsx` — every scroll and intro animation: loader, split-letter hero, typed subline,
  count-ups, masked line reveals, scroll-scrubbed paragraph, velocity marquee, the pinned horizontal work
  section (desktop) and the footer wordmark.
- `src/components/Cursor.tsx` — custom cursor with labels (`data-cursor="…"`) and magnetic buttons (`data-magnetic`).
- Plates (`src/components/plates/*`) animate their own swaps with `useGSAP`.

All motion is skipped for visitors who ask for reduced motion, and the page is fully readable without JavaScript.

## Shortcuts

- `⌘K` / `Ctrl K` — command palette
- `G` — 12-column grid overlay

## Deploy

Push to GitHub and import the repo on Vercel; no environment variables are needed.
