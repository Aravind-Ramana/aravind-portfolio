# Aravind Ramana — personal website

Static site (plain HTML/CSS/JS, no build step) for GitHub Pages.

## Files to upload

| Path | What |
|---|---|
| `assets/img/profile.jpg` | Profile photo (portrait, roughly 230×270 or larger, same ratio). Initials "AR" show until it exists. |
| `assets/Aravind_Ramana_CV.pdf` | CV. Linked from the nav, home page and footer. |
| `assets/papers/zipfian-good-turing-estimator.pdf` | ZGT manuscript |
| `assets/img/zgt/figure1.png` … `figure6.png` | ZGT paper figures (p. 4, 8, 9, 10, 10, 11). A labelled placeholder shows until each one exists. |

## Where to edit

- **Publications**: `assets/js/publications.js`. Each entry has its links, abstract and BibTeX. `selected: true` puts it on the home page. Empty links are hidden.
  - TODO: add the IEEE Xplore link for the PES GM 2026 paper (`links.html`).
- **About / news / highlights**: `index.html`
- **Nav, footer, social links**: the top of `assets/js/site.js`
- **Colors / fonts**: CSS variables at the top of `assets/css/style.css` (light and dark themes)

## Deploy on GitHub Pages

```bash
cd aravind-portfolio
git init -b main && git add . && git commit -m "Personal website"
gh repo create Aravind-Ramana/portfolio --public --source=. --push
gh api -X POST repos/Aravind-Ramana/portfolio/pages -f "source[branch]=main" -f "source[path]=/"
```

The site will be at `https://aravind-ramana.github.io/portfolio/`. To serve it at
`https://aravind-ramana.github.io/` instead, name the repository `Aravind-Ramana.github.io`.
All links are relative, so either option works.

Local preview: `python3 -m http.server 8000`, then open http://localhost:8000.
