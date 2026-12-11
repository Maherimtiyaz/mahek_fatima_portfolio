# Mahek Fatima — portfolio

Backend & AI engineer in Jaipur. A minimal, single-page portfolio with a human / machine view.

**No build step.** Plain HTML, CSS and JavaScript.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

## Edit content
Everything (projects, hackathons, now, books, watchlist, links) lives in **`assets/data.js`**.
Change it there; no other file needs to change.

| File | What it is |
|---|---|
| `index.html` | Page structure |
| `assets/data.js` | All content |
| `assets/app.js` | Rendering, animations, terminal, machine view |
| `assets/style.css` | Design tokens, layout, light/dark themes |
| `assets/posters/` | Watchlist posters |
| `Mahek_Fatima_Resume.pdf` | Résumé linked from the top bar and the receipt |

## Deploy
- **Vercel:** import the repo, Framework preset "Other", no build command, output directory `.`
- **Netlify / GitHub Pages:** publish the repo root as is.

Fonts: Geist, Geist Mono and Instrument Serif (Google Fonts). Respects `prefers-reduced-motion` and the system light/dark setting.
