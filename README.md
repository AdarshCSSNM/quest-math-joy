# quest-math-joy (MathArena)

A browser-based math practice app with timed game modes, built as a
single-page React app. There is no backend and no sign-up: scores are
stored locally in the browser.

**Live site (after GitHub Pages is enabled for this repo):**
https://adarsh-ai-dev.github.io/quest-math-joy/

## What it does

- **Arithmetic Speed** (`/arithmetic`) — 60-second rapid-fire drills
  covering addition, subtraction, multiplication, and division, with
  easy / medium / hard difficulty, streak bonuses, and instant feedback.
- **Advanced Math** (`/advanced`) — 90-second multiple-choice challenges
  generated in the browser: 2x2 matrix determinants, probability,
  statistics, and combinatorics, also with difficulty levels and streaks.
- **Leaderboard** (`/leaderboard`) — your top local scores and personal
  best per mode, saved in `localStorage` (per browser/device, not shared
  online).
- **Job Board** (`/jobs`) — a static, sample list of internship /
  pre-placement / full-time listings defined in `src/lib/jobListings.ts`,
  filterable by type. The entries are placeholder sample data and their
  "Apply" links currently point to `#`.

Problems are generated client-side in `src/lib/mathProblems.ts`; nothing
is fetched from a server.

## Tech stack

- React 18 + TypeScript
- Vite 5 (with `@vitejs/plugin-react-swc`)
- React Router 6 (`BrowserRouter`)
- Tailwind CSS 3 with shadcn/ui-style components (Radix UI primitives)
- TanStack React Query, Lucide icons
- Vitest + Testing Library, Playwright config, ESLint

## Run locally

```bash
npm install
npm run dev
```

The dev server runs on port 8080 (see `vite.config.ts`).
A Bun lockfile is also present in the repo, so `bun install` /
`bun run dev` work as an alternative.

## Build

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
npm test          # run Vitest tests
npm run lint      # run ESLint
```

## Deployment (GitHub Pages)

`.github/workflows/pages.yml` builds the app on every push to `main`
(and on manual `workflow_dispatch`) with
`vite build --base=/quest-math-joy/`, copies `dist/index.html` to
`dist/404.html` so client-side routes survive a refresh, and deploys
`dist/` via GitHub Pages.

One-time setup by the repo owner: **Settings > Pages > Build and
deployment > Source: GitHub Actions**. After that, the site is live at
https://adarsh-ai-dev.github.io/quest-math-joy/ and redeploys on each
push to `main`.

## Author

Adarsh Suvarna
