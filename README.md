# Academic Personal Website (Astro + GitHub Pages)

A clean, editorial-style academic personal website built with [Astro](https://astro.build/) featuring:

- **About** — Bio, academic links, research interests, news timeline, and highlights
- **Projects** — Tag-filterable research & software cards with Markdown detail pages
- **CV** — Scannable academic CV with **Print / Save PDF** styles, Abstract toggles, and one-click **BibTeX** copy
- **Recommended Readings** — "Currently Reading" spotlight, category filter, and live search
- **Music** — "Current Rotation" showcase, mood/category filters, and bespoke geometric cover tiles
- **Dark / Light Mode** — Persisted theme toggle with system preference detection

## Quick Start

```bash
npm install
npm run dev      # Start local dev server at http://localhost:4321
npm run check    # TypeScript + Astro diagnostics
npm run build    # Build static site into ./dist
npm run preview  # Preview the production build locally
```

## Where to Edit Your Content

All placeholder content is intentionally separated into easy-to-edit files:

| Section | File(s) |
| :--- | :--- |
| Name, bio, affiliation, links, news | `src/data/profile.ts` |
| Profile photo (optional) | Place `public/avatar.jpg` and set `avatar: '/avatar.jpg'` in `src/data/profile.ts` |
| Projects (cards & detail write-ups) | `src/content/projects/*.md` |
| CV entries & publications | `src/data/cv.ts` |
| Downloadable CV PDF (optional) | Place `public/cv.pdf` and set `pdfPath: '/cv.pdf'` in `src/data/cv.ts` |
| Recommended Readings | `src/data/readings.ts` |
| Music Listening Log | `src/data/music.ts` |
| Site URL / GitHub Pages base path | `astro.config.mjs` |
| Colors & typography | `src/styles/global.css` |

## Deploying to GitHub Pages

A GitHub Actions workflow is already included at `.github/workflows/deploy.yml`.

1. Create a GitHub repository:
   - **Option A (Personal URL `https://<username>.github.io`):** Name the repository `<username>.github.io`. Keep `base` commented out in `astro.config.mjs` and update `site: 'https://<username>.github.io'`.
   - **Option B (Project URL `https://<username>.github.io/<repo>`):** Use any repository name, set `site: 'https://<username>.github.io'`, and uncomment `base: '/<repo>'` in `astro.config.mjs`.
2. Push this project to the `main` branch on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial academic website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to finish — your site will be live!
