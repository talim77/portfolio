# Portfolio Architecture & Walkthrough

This document walks through how **`talim77/portfolio`** is structured across the main Biodata/Services landing page (`index.html`), the full All-Projects directory (`projects/index.html`), and the relocated v1 showcase (`page/index.html`).

---

## Directory Structure

```text
portfolio/
├── index.html                      # Main page: Hero, Biodata, Services, Reference Work & Bottom Quick Links
├── projects/
│   ├── index.html                  # Full 10-project filterable & searchable cards directory
│   ├── css-starbucks/              # Consolidated Starbucks Rewards CSS clone
│   ├── js-projects/                # Consolidated JS Random Color Generator
│   └── plumbing-demo/              # Standalone plumbing service interactive demo
├── page/
│   └── index.html                  # Relocated v1 CSS & JS portfolio showcase
├── assets/
│   ├── css/
│   │   └── portfolio.css           # Shared responsive stylesheet for index.html & projects/index.html
│   ├── icons/                      # SVG/PNG app icons for AudioLab, LabPro & Patna Biriyani
│   └── js/
│       └── portfolio.js            # Category filters, "/" shortcut & live search (used on projects/index.html)
├── JavaScript/
│   └── JS Change bg color.html     # DOM click-counter RGB background changer
├── starbucks.html                  # Original v1 Starbucks link target (for page/index.html)
├── monstercat.html                 # Monstercat release page clone
├── stark.html                      # Stark library page clone
├── style.css & Go-To-Portfolio.css # Stylesheets shared by legacy clones & v1 archive
├── README.md
└── WALKTHROUGH.md
```

---

## Page & Navigation Flow

1. **Main Portfolio (`index.html`):**
   - Introduces Talim Ansari (`@talim77`) with a structured **Biodata & Tech Stack** section (`#about`).
   - Outlines 4 core **Services** (`#services`), each tied to real proof-of-work builds.
   - Displays 4 flagship **Reference Projects** (`#featured`) in a responsive 2×2 grid.
   - Ends with `#all-projects`: clickable quick-link cards for all 10 projects (`target="_blank"`) plus a primary CTA to `projects/index.html`.

2. **All Projects Directory (`projects/index.html`):**
   - Uses `assets/css/portfolio.css` and `assets/js/portfolio.js` to render all 10 public project cards with category filters (`All`, `Web Apps & Sites`, `UI Clones`, `JS & Archive`) and live search (`/`).
   - Uses the CSS stretched-link pattern (`.card-primary-link::after` at `z-index: 1`, `.card-repo-link` at `z-index: 2`) so clicking any card opens the live app/demo in a new tab while the bottom-right pill opens its exact GitHub repo or subfolder.

3. **Legacy Portfolio Preservation (`page/index.html`):**
   - Original root showcase preserved with `../` asset paths and a top navigation bar returning to `../index.html`.
