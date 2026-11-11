# Pritul Roy — Portfolio (React + Vite + Tailwind + Framer Motion)

    npm install
    npm run dev       # local preview
    npm run build     # outputs dist/

## Add your project screenshots (no code editing)
Copy your screenshots into `public/images/projects/` with exactly these names:

| Project | File name |
|---|---|
| GeneFlow | `geneflow.png` |
| HealthVault | `healthvault.png` |
| LifeMetrics | `lifemetrics.png` |
| DNA Sequence Analyzer | `dna-analyzer.png` |
| Hotel Management System | `hotel-management.png` |
| Python GUI Calculator | `gui-calculator.png` |

They appear on the cards automatically. `.jpg`, `.jpeg` and `.webp` also work (same name, different extension). A missing file keeps the "Project Screenshot Coming Soon" placeholder. If the image doesn't update after replacing a file, hard refresh (Ctrl+Shift+R).

Tips: use 16:9 images (e.g. 1600x900). Other shapes are cropped to fit, not stretched. Advanced: setting `image: '/path.png'` on a project in `src/data/content.js` overrides the automatic name.

## Other edits
- All text, links, dates, certificate URLs and the graduation year: `src/data/content.js`
- A project shows "Live Demo" only if it has a `demo` URL; a certificate shows "View Credential" only if it has a `url`.
- Colors: CSS variables at the top of `src/index.css`.

## GitHub Pages
Repo Settings > Pages > Source: **GitHub Actions**. The workflow in `.github/workflows` builds and deploys on every push to `main`.

## Restoring the previous version
The code as it was before the latest update is saved in `backup/src-before-this-update/` (and `backup/README-before-this-update.md`). To roll back, replace `src/` with that folder's contents. The `backup/` folder is not part of the build.

## Contact cards
Email, LinkedIn, GitHub, Facebook and Instagram are listed in `contact.items` in `src/data/content.js`. Edit a handle or link there; the cards update automatically.
