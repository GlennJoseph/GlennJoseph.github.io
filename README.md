# GlennJoseph.github.io

Personal portfolio built with Vue 3 and Vite, deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

## Editing content

All text (profile, skills, projects, lessons, links) lives in `src/data/portfolio.js`.
Components in `src/components/` only handle layout.

- Photo: put an image in `public/` and set `profile.photo` (for example `'/photo.jpg'`)
- Links: add entries to the `links` array

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys `dist/` on every push to `main`.

One-time setup: in the repo go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
