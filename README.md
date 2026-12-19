# ADEDAYO — portfolio

A calm, editorial personal portfolio built with **Next.js 14 (App Router)**, React and Tailwind CSS. The site is a small dynamic app: one home page, three statically generated project pages and a printable resume page.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # Next.js lint checks
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home — hero, affiliations, projects, timeline, resume teaser, contact |
| `/work/princek-logs-marketplace` | Project detail, generated from data |
| `/work/devcv` | Project detail, generated from data |
| `/work/aura-video-ascii` | Project detail, generated from data |
| `/resume` | One-page A4 resume with print / Save as PDF |

## Project structure

```
app/
  layout.js                 Root layout, fonts, metadata, nav + footer
  globals.css               Tokens, base styles, reveal + print styles
  page.js                   Home page (composes the sections)
  not-found.js              Custom 404
  resume/page.js            A4 resume
  work/[slug]/page.js       Dynamic project pages
components/
  Nav.jsx  Hero.jsx  RoleList.jsx  ProjectList.jsx  Timeline.jsx
  ResumeTeaser.jsx  ContactCTA.jsx  Footer.jsx  ScrollReveal.jsx
  PortraitTilt.jsx  StatusTag.jsx  LocalClock.jsx  PrintButton.jsx
data/
  site.js                   Name, contact links, nav, timezone
  projects.js               Project list + live URLs + helpers
  experience.js             Affiliations, education, timeline
  skills.js                 Resume summary + skill groups
hooks/
  useLocalTime.js           Ticking WAT clock
public/images/
  portrait.jpg              Your sketch portrait
  projects/                 Live thumbnails + screenshots
```

All editable copy lives in `data/`. Components only render it.

## Design tokens

Colors live as CSS variables in `app/globals.css`:

- `--paper: #E4E4E1` — warm light grey page background
- `--paper-deep: #D7D7D3` — subtle hover/fill surfaces
- `--paper-light: #F6F6F3` — off-white sheet surfaces
- `--ink: #111111` — near-black text
- `--accent: #9A3F22` — restrained brick red for links and hovers

Fonts are loaded with `next/font/google` in `app/layout.js` and exposed as CSS variables (`--font-display` = Fraunces, `--font-sans` = Inter, `--font-mono` = IBM Plex Mono). Tailwind maps them to `font-display`, `font-sans` and `font-mono` in `tailwind.config.js`.

## Motion and accessibility

- `ScrollReveal` uses `IntersectionObserver` for a small fade-up. It renders fully visible for reduced-motion users and via a `<noscript>` fallback.
- `PortraitTilt` adds a gentle pointer tilt on fine-pointer devices and a small scroll parallax; both are skipped when `prefers-reduced-motion: reduce` is set.
- Smooth anchor scrolling, visible focus rings, a skip link, semantic landmarks, labelled external links and AA-friendly body/label contrast.
- The resume page hides all site chrome in print and emits a single A4 sheet.

## Deploying to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: **Next.js**. The default build command `npm run build` and output `.next` are correct.
4. Add `NEXT_PUBLIC_SITE_URL` as an environment variable set to your final domain, and set `site.url` in `data/site.js` to the same value. This drives canonical and Open Graph URLs.
5. Click **Deploy**. Later pushes deploy automatically.

## Placeholders to replace

Everything still needing your input is listed here:

| Placeholder | Where | Notes |
| --- | --- | --- |
| `url: 'https://example.com'` | `data/site.js` | Your real domain for canonical/OG URLs |
| `/images/og-default.png` | `app/layout.js` | 1200×630 social share image — does not exist yet |
| PrinceK description + tech list | `data/projects.js` | Currently a best guess; refine the copy |
| PrinceK `githubUrl` | `data/projects.js` | Real repository URL |
| DevCV description + tech list | `data/projects.js` | Currently a best guess; refine the copy |
| DevCV `githubUrl` | `data/projects.js` | Real repository URL |
| aura `liveUrl` | `data/projects.js` | Empty — add a demo URL if one exists |
| aura `githubUrl` | `data/projects.js` | Real repository URL |
| `/images/projects/aura-video-ascii.jpg` | `data/projects.js` | Screenshot/thumbnail not captured yet |
| `Class of 2028` | `data/experience.js` | Confirm graduation year (affiliation + education) |
| `2026` note + items | `data/experience.js` | Update what you are currently building |

Already supplied and wired in:

- Portrait → `public/images/portrait.jpg`
- Email → `victoradeleke55@yahoo.com`
- WhatsApp → `+2349132891389` / `https://wa.me/2349132891389`
- GitHub → `https://github.com/Yoofam`
- PrinceK live URL → `https://princeklogs.orizon.run/#store`
- DevCV live URL → `https://devcv.orizon.run/`
- Live thumbnails → `public/images/projects/princek-logs.jpg` and `devcv.jpg`
