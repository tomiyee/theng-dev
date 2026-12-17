# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This project uses pnpm (pinned via `packageManager`). Note `pnpm deploy` is a pnpm built-in — always use `pnpm run deploy`.

```bash
pnpm dev          # Start dev server with HMR
pnpm build        # Type-check with tsc, then bundle with Vite (output: build/)
pnpm lint         # ESLint on .ts/.tsx, zero warnings allowed
pnpm lint-fix     # ESLint with auto-fix
pnpm style        # Prettier write
pnpm style-check  # Prettier check (runs in pre-commit)
pnpm run deploy   # Build and push to GitHub Pages via gh-pages
```

Pre-commit hooks run `lint` and `style-check` automatically before every commit.

## Architecture

This is a single-page React portfolio site built with Vite + TypeScript. There are no tests.

**Routing** — `src/routes/index.tsx` composes two route configs via `useRoutes`:

- `HomeRoute` — renders `<Banner>` above `<MainLayout>` with `<Home>` as the child. The Banner is only shown on `/`.
- `MainRoutes` — shares `<MainLayout>` (Navbar + Outlet + Footer) for `/projects` and the 404 fallback.

**Layout** — `src/layout/MainLayout.tsx` wraps every page with `<Navbar>` and `<Footer>`. The home page is special: it prepends the full-viewport `<Banner>` before `MainLayout`, so the Banner sits outside the Navbar/Footer shell.

**Banner** — `src/layout/Banner/` is a canvas-based boid flocking simulation. `Boid.ts` and `Vector2D.ts` are pure simulation classes; `Banner.tsx` drives the `requestAnimationFrame` loop and wires up mouse tracking.

**Theming** — MUI `ThemeProvider` is set up in `App.tsx` using the theme defined in `src/theme/index.tsx`. All palette and typography customisation lives there.

**Prerendering / SEO** — `pnpm build` also runs an SSR build of `src/entry-server.tsx` (renders `<App>` with `StaticRouter` and extracts Emotion CSS) and `scripts/prerender.js`, which writes real HTML for `/` and `/projects` into `build/` via the `<!--app-head-->`/`<!--app-html-->` placeholders in `index.html`. The client still mounts with `createRoot` (no hydration), so code running during render must guard `window` (`typeof window === 'undefined'`). OG/Twitter meta lives in `index.html`; the preview image `public/og-image.png` is generated from `scripts/og-image.html`. Add new routes to `public/sitemap.xml` and the prerender route list.

**Analytics** — GoatCounter (`theng.goatcounter.com`) is loaded by a script tag in `index.html`. It counts the first page load, and `src/hooks/usePageviews.ts` counts client-side route changes. count.js ignores localhost; to exclude your own browser in production, visit `https://theng.dev/#toggle-goatcounter`.

**Project data** — `src/data/projects.ts` is the single source of truth for portfolio projects (typed `Project[]`). Entries with `featured: true` render as large cards on the home page (`ProjectsSection`); every entry appears on the `/projects` archive, sorted newest first by `year`. Link icons and labels come from `src/utils/links.tsx`. `ProjectCard` and its styled pieces live in `src/components/ProjectCard.tsx` and are shared by both views.

**Assets** — The resume is served unhashed at `/resume.pdf` from `public/resume.pdf`; link to that path, don't import it. Images in `src/assets/` are WebP, sized to about 2× their display size (portrait 700px, project and experience screenshots in `src/assets/projects/` 1200px wide at their own aspect ratio; company logos in `src/assets/logos/` are SVG or 192px square).

**Styling** — MUI `sx` prop and `styled()` are used throughout. Prettier is configured for single quotes (`.prettierrc.json`). ESLint extends `eslint:recommended`, `plugin:react/recommended`, and `plugin:@typescript-eslint/recommended` with camelCase enforcement and no-param-reassign.

## Screenshots for PRs (Playwright)

When attaching before/after screenshots of home-page sections:

- **Neutralise the sticky navbar.** `.MuiAppBar-root` is `position: sticky` (`src/layout/Navbar/Navbar.css`). Element screenshots taller than the viewport are scrolled and stitched, so the bar gets painted mid-image. Pass `style: '.MuiAppBar-root { position: static !important; }'` to `locator.screenshot()`.
- Target sections by id (`#about`, `#projects`) and capture desktop (1440×900) and mobile (390×844, `deviceScaleFactor: 2`). Use `animations: 'disabled'` and `waitUntil: 'networkidle'`.
- For "before" shots, keep the dev server running and temporarily `git checkout origin/main -- <paths>` (Vite HMR reloads), capture, then `git checkout HEAD -- <paths>`.
- Install Playwright in a scratch directory, not in this repo. Don't run `npm install` here: the repo uses `yarn.lock`. Running `npm install`, or `npm run style` on Windows, can produce a `package-lock.json` and line-ending-only diffs. Check `git status` before committing.
- Host the images on an orphan `pr-assets/<branch>` branch and reference them through `raw.githubusercontent.com` URLs, so binaries stay out of `main`.

## Deployment

Merge to `main`, then run `pnpm run deploy` from the `main` branch. This builds the site and publishes the `build/` directory to GitHub Pages at `theng.dev`. The deploy may take a few minutes to propagate.
