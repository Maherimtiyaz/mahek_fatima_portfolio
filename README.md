# Mahek Fatima — Portfolio

Backend & AI engineer. A minimal, single-page portfolio with two ways to read it:
a **human** view and a **machine** view (YAML generated from the same data).

Built as plain **HTML + CSS + JavaScript**. No build step, no dependencies, no framework.

---

## Live site

Not deployed yet — see [Deploy](#deploy).

---

## Features

- **Single page** — `/about`, `/now`, `/work`, `/hackathons`, `/log`, `/notes`,
  `/library`, `/watching`, `/ask`, `/contact`, addressed like API routes.
- **Human / machine toggle** — the machine view renders the whole site as YAML.
- **Light / dark theme** — follows the system setting by default; a manual toggle is
  remembered in `localStorage`.
- **Live touches** — local clock, `access.log`-style request trace, terminal headings.
- **Accessible motion** — every animation respects `prefers-reduced-motion`.
- **Content-first** — all copy lives in one file, `assets/data.js`.

---

## Structure

```
mahek_fatima_portfolio/
├── index.html                  # page structure and landmarks
├── assets/
│   ├── data.js                 # all content (single source of truth)
│   ├── app.js                  # rendering, animations, terminal, machine view
│   ├── style.css               # design tokens, layout, themes
│   └── posters/                # 22 watchlist posters (JPG)
├── Mahek_Fatima_Resume.pdf     # résumé linked from the top bar
├── README.md
└── .gitignore
```

| Path | Purpose |
|---|---|
| `index.html` | Page skeleton, meta tags, favicon, font links |
| `assets/data.js` | Person, now, projects, hackathons, log, notes, reading, watching, links |
| `assets/app.js` | Data rendering, scroll reveal, theme toggle, human/machine view |
| `assets/style.css` | Design tokens, typography, layout, light/dark themes |
| `assets/posters/` | Poster images; titles without one fall back to typographic cards |
| `Mahek_Fatima_Resume.pdf` | Résumé linked from the top bar and the receipt |

---

## Run locally

Any static file server works — no install or build required.

**Python**
```bash
python -m http.server 8000
```

**Node**
```bash
npx serve .
```

Then open <http://localhost:8000>.

> Opening `index.html` directly with `file://` also works, but a server better
> matches how it will behave in production.

---

## Edit content

Everything is in **`assets/data.js`**, exposed as `window.SITE`:

| Key | Controls |
|---|---|
| `person` | Name, role, timezone, email, résumé path, social links |
| `now` | “Currently building” card, just-shipped items, also-working-on list |
| `projects` | Work rows: name, status, year, one-liner, stack, links |
| `hackathons` | Hackathon entries, newest first |
| `log` | Timeline entries |
| `notes` | Short notes |
| `reading` | Current book and shelves |
| `watching` | Watchlist and `posters` filename map |
| `following` | Sports / interests |

Edit the file — no other file needs to change.

**Add a poster:** drop the image in `assets/posters/` and add
`"Title": "file.jpg"` to `SITE.posters`.

---

## Deploy

No build command, output directory is the repo root (`.`).

**GitHub Pages**
1. **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, folder: `/ (root)`

**Vercel** — import the repo, framework preset **Other**, no build command.

**Netlify** — publish the repo root as-is.

---

## Design notes

- **Type:** Geist, Geist Mono, Instrument Serif (Google Fonts).
- **Themes:** tokens in `:root`, dark overrides via `[data-theme="dark"]`.
- **Motion:** `IntersectionObserver` for scroll reveal; disabled under
  `prefers-reduced-motion: reduce`.
- **State:** theme choice only — persisted in `localStorage`, nothing else.

---

## Contact

- GitHub — <https://github.com/Maherimtiyaz>
- LinkedIn — <https://linkedin.com/in/mahek-fatima>
- X — <https://x.com/itzmaherimtiyaz>
- Medium — <https://medium.com/@mahimaher343>
- Email — <mahekimtiyaz7@gmail.com>
