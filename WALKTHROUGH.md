# Portfolio Architecture & Walkthrough

This document walks through how **`talim77/portfolio`** is structured, how cards distinguish between internal folders and external repositories, and how legacy projects are preserved.

---

## Directory Structure

```text
portfolio/
├── index.html                      # Main modern dark developer portfolio hub
├── page/
│   └── index.html                  # Relocated v1 CSS & JS portfolio showcase
├── assets/
│   ├── css/
│   │   ├── portfolio.css           # Stylesheet for main portfolio hub
│   │   └── project-detail.css      # Shared stylesheet for standalone project pages
│   ├── icons/                      # SVG/PNG app icons for AudioLab, LabPro & Patna Biriyani
│   └── js/
│       └── portfolio.js            # Category filters, "/" shortcut & live search
├── projects/
│   ├── css-starbucks/              # Consolidated Starbucks Rewards CSS clone
│   ├── js-projects/                # Consolidated JS Random Color Generator
│   └── plumbing-demo/              # Standalone plumbing service interactive demo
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

## How Navigation & Cards Work

1. **Full-Card Click (`target="_blank"`):**
   - Each `<article class="project-card">` has `position: relative`.
   - The primary title link (`.card-primary-link`) uses `::after { content: ""; position: absolute; inset: 0; z-index: 1; }`, turning the whole card into a clean accessible link that opens the target page in a new tab (`rel="noopener noreferrer"`).
   - The repo pill (`.card-repo-link`) sits at `z-index: 2`, allowing independent one-click access to the exact GitHub repository or subfolder without nesting `<a>` tags.

2. **Repo Identification:**
   - **External Repositories:** Cards hosted in separate repos (`audiolab`, `labpro`, `Resturants`) show green-accented badges (`Repo: <name>`) and display their full `https://talim77.github.io/<repo>/` URL.
   - **Portfolio-Hosted Projects:** Projects inside this repo (`projects/*`, `monstercat.html`, `stark.html`, `JavaScript/*`, `page/index.html`) show cyan-accented badges (`In: portfolio`) and display their `portfolio/...` path.

3. **Filtering & Search (`assets/js/portfolio.js`):**
   - Buttons with `data-filter` filter cards across `all`, `major`, `clones`, and `practice`.
   - The search input filters against `data-search` keywords (titles, repo names, and tech tags), updates `#project-count`, and displays `#empty-state` with a reset action when zero cards match.

4. **Legacy Portfolio Preservation (`page/index.html`):**
   - The original root `index.html` was relocated to `page/index.html` with `../` relative asset/CSS paths and a fixed top bar linking back to `../index.html`.
   - Legacy clone pages retain the floating `Go To Portfolio` button (`Go-To-Portfolio.css`), returning visitors straight to the main portfolio hub.
