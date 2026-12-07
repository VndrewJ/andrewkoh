# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (andrew-koh.com): React 19 + Vite + Tailwind CSS v4 + React Router 7, plain JSX (no TypeScript). Deployed to GitHub Pages by `.github/workflows/static.yml` on every push to `main`; the custom domain comes from `public/CNAME`.

## Commands

- `npm run dev`: dev server at http://localhost:5173 (`npm run dev -- --host` to expose it on the LAN)
- `npm run build`: production build into `dist/`, and copies `index.html` to `404.html`
- `npm run preview`: serve the built site at http://localhost:4173
- `npm run lint`: ESLint (flat config in `eslint.config.js`)

There is no test suite. Verify changes with lint, then `npm run build && npm run preview`. Some problems only show up in the built site, such as broken asset paths or 404s when refreshing a client-side route.

## Architecture

- **Routing**: `src/App.jsx` uses `BrowserRouter` with two routes, `/` (Home) and `/projects` (Projects). GitHub Pages has no SPA fallback, so deep links work only because `dist/404.html` is a copy of `index.html`. Keep that copy step in the build script and the workflow if you change either.
- **Content is data-driven**: most edits happen in `src/data/`, not in the components.
  - `src/data/projects.js` holds the project list. Fields: `id`, `title`, `year`, `category`, `description` (card text), `longDesc`, `tags`, `techStack` (`[{label, items}]`), `links` (`{name, type, url}`; `type` such as `github` or `pdf` picks the icon), `image` (thumbnail path under `/thumbnails/`), `folder`, `media`.
  - `src/data/longDesc.js` holds the long descriptions as Markdown template strings, keyed by constants (e.g. `longDesc.V_EUREKA`). `ProjectModal` renders them with `react-markdown`.
- **Project media**: `media[].url` resolves to `/projects/<folder>/<url>` (from `public/projects/<folder>/`), except Google Drive URLs, which are embedded directly as iframes. Media `type` is `image` or `video`.
- **Projects page flow**: `ProjectGrid` holds the selected project and opens `ProjectModal`. Opening the modal hides the navbar through `setShowNavbar`, a state setter passed down from `App` through `Projects`.
- **Static assets**: everything in `public/` is served from the site root. The resume link is hardcoded in `src/pages/Home.jsx`, so update it whenever the resume PDF in `public/` is renamed.
- **Styling**: Tailwind v4 via `@import "tailwindcss"` in `src/index.css` and `@tailwindcss/postcss`. The theme uses a cream background (`#fff0d7`) with cyan-700/800 accents; the decorative corner triangles live in `App.jsx`, and the custom scrollbar styles live in `index.css`.
