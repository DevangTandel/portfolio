# Devang Tandel — Portfolio

Premium dark, Apple-inspired personal portfolio built with Astro.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (typically http://localhost:4321).

## Production build

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`.

## Deploy free with Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select this repository.
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Deploy. Future pushes to the connected branch redeploy automatically.

## Before publishing — personalization checklist

- [ ] Replace GitHub and LinkedIn placeholder URLs in `src/pages/index.astro`.
- [ ] Replace `hello@devangtandel.com` with your real contact email.
- [ ] Add your PDF as `public/resume.pdf`.
- [ ] Add verified employers, dates, and measurable impact in Experience.
- [ ] Add repository links, screenshots, and verified implementation outcomes to project pages.
- [ ] Keep project statuses accurate; current featured projects are clearly labeled as concepts/explorations.
- [ ] Update `site` in `astro.config.mjs` after choosing your production domain.

## Pages

- `/` — Single-page portfolio
- `/projects/trailcore`
- `/projects/fortlane`
- `/projects/finance`

## Notes

This is a static site; no database, server, or paid service is required for the MVP.
