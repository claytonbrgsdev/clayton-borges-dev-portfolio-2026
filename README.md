# Clayton Borges — portfolio

[![CI](https://github.com/claytonbrgsdev/clayton-borges-dev-portfolio-2026/actions/workflows/ci.yml/badge.svg)](https://github.com/claytonbrgsdev/clayton-borges-dev-portfolio-2026/actions/workflows/ci.yml)

Source code of my personal portfolio: a bilingual (EN/PT) Next.js site with scroll-driven sections, real-time 3D, Web Audio and **The Lab**, a set of 22 generative p5.js experiments organised as a "field guide to emergence".

**Live:** https://claytonborges-portfolio.vercel.app

![Home page](docs/images/home.png)

![The Lab](docs/images/lab.png)

## What's inside

- **Portfolio pages** (`/en`, `/pt`): home, projects with case studies, hardware, about and contact. Smooth scrolling with Lenis, animation with GSAP, background sketches in p5.js and Three.js.
- **The Lab** (`/lab`): 22 scroll-driven experiments in three acts (Form, Force, Mind): cellular automata, L-systems, strange attractors, Ising model, Chladni patterns, fractals and more. Each one lives at its own `/lab-phase-*` route and can also be read as a sequential narrative (`/lab-part-1` to `/lab-part-3`).
- **Sound**: small synths written with the Web Audio API (`src/lib/audio/`) used by the interactive instrument pieces.
- **Contact form**: a Next.js route handler (`src/app/api/contact`) that sends mail through [Resend](https://resend.com).
- **i18n**: locale-prefixed routes with a small proxy that redirects to the default locale; strings live in `src/lib/i18n/{en,pt}.json`.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Lenis · p5.js 2 · Three.js · Web Audio API · Resend · deployed on Vercel.

## Project structure

```
src/
  app/
    [locale]/          portfolio pages (home, projects, hardware, about, contact)
    lab/               Lab landing page
    lab-part-*/        Lab as a three-act narrative
    lab-phase-*/       one route per Lab experiment
    api/contact/       contact form endpoint (Resend)
  components/
    *Lab.tsx           the Lab experiments (p5.js sketches as React components)
    sections/          page sections
    sketches/          background and decorative sketches
  lib/
    data/              projects, case studies, experiments, stack
    audio/             Web Audio synths
    i18n/              EN/PT dictionaries
  proxy.ts             locale redirect
case-studies/          long-form case study texts
public/                images, videos and project media
docs/                  design notes, plans and audits written while building the site
```

## Running locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:3000 (it redirects to `/en`). The Lab is at http://localhost:3000/lab.

Optional environment variables (`.env.local`):

| Variable | Used for |
| --- | --- |
| `RESEND_API_KEY` | sending the contact form; without it the endpoint returns an error and the rest of the site works |
| `NEXT_PUBLIC_SITE_URL` | canonical URL for metadata, `robots.txt` and the sitemap |

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

Every pull request and every push to `main` runs [GitHub Actions](.github/workflows/ci.yml): `npm ci`, ESLint with `--max-warnings 0` and `npm run build`.

The large GLB models used by the experimental 3D world scene (`src/components/WorldLab.tsx`) are not in the repository: `public/models` is kept empty and excluded from Vercel uploads. Drop your own `.glb` files there to try that scene locally; the rest of the site does not need them.

## Status

Live and actively maintained. The `docs/` folder keeps the design and planning notes from each iteration of the site (in Portuguese and English).

## License

The source code is released under the [MIT License](LICENSE).

The content is not: texts, case studies, photos, images, videos and 3D models (in `case-studies/`, `public/` and the site copy in `src/`) are © Clayton Borges, all rights reserved, unless a file says otherwise. Please don't reuse them without permission.
