# andrew-koh.com

My personal portfolio website, live at [andrew-koh.com](https://andrew-koh.com). It showcases my projects (embedded systems, robotics, ML and more) along with my resume.

Built with React, Vite, Tailwind CSS and React Router, and deployed to GitHub Pages.

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173 with hot module reloading.

## Commands

| Command           | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Start the local dev server with HMR                                 |
| `npm run build`   | Build for production into `dist/` (also creates `dist/404.html`)    |
| `npm run preview` | Serve the production build locally to check it before deploying    |
| `npm run lint`    | Run ESLint over the project                                         |

## Debugging and testing

There's no automated test suite yet, so checks are manual:

1. **Lint:** `npm run lint` catches common React and hooks mistakes.
2. **Dev check:** `npm run dev` and click through the pages. Errors show in the browser console and in the Vite overlay. React DevTools is useful for inspecting component state.
3. **Production check:** `npm run build && npm run preview`, then open http://localhost:4173. Do this before pushing, since some issues (broken asset paths, routing on refresh) only show up in the built site.

To expose the dev server on your local network (e.g. to test on a phone), run `npm run dev -- --host`.

## Project structure

```
public/            Static assets served as-is (resume PDF, thumbnails, project media, CNAME)
src/
  pages/           Route pages (Home, Projects)
  components/      Navbar, Footer, project cards, grid and modal
  data/
    projects.js    Project list: titles, tags, tech stack, links, thumbnail
    longDesc.js    Long-form Markdown descriptions shown in the project modal
```

### Adding a project

1. Add an entry to `src/data/projects.js`.
2. Put its thumbnail in `public/thumbnails/` and any other media in `public/projects/<folder>/`.
3. Add its long description to `src/data/longDesc.js`.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/static.yml`. It builds the site and deploys `dist/` to GitHub Pages. `404.html` is a copy of `index.html` so that client-side routes still work when a page is refreshed or opened directly.
