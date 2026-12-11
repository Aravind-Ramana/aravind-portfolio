# Aravind Ramana — personal website

Static site (plain HTML/CSS/JS, no build step) for GitHub Pages.

## Paper and site assets

| Path | What |
|---|---|
| `assets/papers/zipfian-good-turing-estimator.pdf` | ZGT manuscript, linked from its publication and project page. |
| `assets/papers/logit-geometry.pdf` | Logit Geometry paper, linked from its publication and project page. |
| `assets/Aravind_Ramana_CV.pdf` | CV; linked on the site, but the file still needs to be added. |
| `assets/img/zgt/figure1.png` … `figure6.png` | ZGT paper figures (pp. 4, 8, 9, 10, 10, 11); labelled placeholders show until added. |

## Where to edit

- **Publications**: `assets/js/publications.js`. Each entry has its links, abstract and BibTeX. `selected: true` puts it on the home page. Empty links are hidden.
  - TODO: add the IEEE Xplore link for the PES GM 2026 paper (`links.html`).
- **About / news / highlights**: `index.html`
- **Nav, footer, social links**: the top of `assets/js/site.js`
- **Colors / fonts**: CSS variables at the top of `assets/css/style.css` (light and dark themes)

## Deploy on GitHub Pages

The live site is at <https://aravind-ramana.github.io/> and is served from the
`Aravind-Ramana/Aravind-Ramana.github.io` repository. This project has no build
step; publish updated site files to that repository's `main` branch.

Local preview: `python3 -m http.server 8000`, then open http://localhost:8000.
