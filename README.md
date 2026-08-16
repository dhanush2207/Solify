# NeedNow

"Say what you need. Get it nearby." — an interactive prototype of a natural-language local-services app: users describe a need in plain English, NeedNow parses it into intent/product/quantity/time, matches nearby mock providers, and simulates the full request → notify → accept → connect flow, including a separate provider dashboard and an autoplay product demo.

This is a static frontend prototype: all data is mocked in `src/App.jsx`, all interactions are simulated with React state and `setTimeout`. No backend, database, or API keys are required.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output is written to `dist/`. Preview the production build with:

```bash
npm run preview
```

## Deploy

`dist/` is a plain static site — deploy it to any static host:

- **Vercel / Netlify**: connect the repo (or drag-and-drop the `dist/` folder), build command `npm run build`, output directory `dist`.
- **GitHub Pages / any static file server**: upload the contents of `dist/` directly.

## Project structure

```
neednow/
├── index.html          entry HTML, mounts #root
├── package.json         dependencies + npm scripts
├── vite.config.js        Vite + React plugin config
├── src/
│   ├── main.jsx          React root, imports index.css
│   ├── App.jsx           the entire NeedNow app (screens, mock data, styles)
│   └── index.css         minimal global reset / page background
└── public/               static assets (none required by the app itself)
```

All of NeedNow's design tokens and component styles live in a single template-literal `<style>` block at the bottom of `src/App.jsx` (scoped under the `.nnRoot` class), exactly as in the original artifact — nothing was extracted, redesigned, or removed.

## Notes

- Fonts (Space Grotesk, Space Mono) load from Google Fonts via `@import` inside that same style block — an internet connection is needed the first time a browser renders the page for the fonts to load (the app still works without it, using the system sans-serif fallback).
- Icons come from `lucide-react`.
