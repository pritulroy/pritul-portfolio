# Pritul Roy — Portfolio (React + Vite + Tailwind + Framer Motion)

    npm install
    npm run dev       # local preview
    npm run build     # outputs dist/

## Add your project screenshots
1. Save each screenshot in `public/images/projects/` using these names:
   `geneflow.png`, `healthvault.png`, `lifemetrics.png`, `dna-analyzer.png`, `hotel-management.png`, `gui-calculator.png`
2. Open `src/data/content.js`, find the `projects` list, and change `image: null` to the path:

       image: '/images/projects/geneflow.png'

3. Save. The screenshot replaces the "Coming Soon" placeholder automatically.

Tips: use 16:9 images (e.g. 1600x900). Other shapes are cropped to fit, not stretched. If a path is wrong, the placeholder stays, so you never see a broken image. Leave `image: null` to keep the placeholder.

## Other edits
- All text, links, dates, certificate URLs and the graduation year: `src/data/content.js`
- A project shows "Live Demo" only if it has a `demo` URL; a certificate shows "View Credential" only if it has a `url`.
- Colors: CSS variables at the top of `src/index.css`.

## GitHub Pages
Repo Settings > Pages > Source: **GitHub Actions**. The workflow in `.github/workflows` builds and deploys on every push to `main`.
