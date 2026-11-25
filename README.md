# Talim Ansari (`@talim77`) — Developer Portfolio

A central developer portfolio hub hosted on GitHub Pages at **[talim77.github.io/portfolio](https://talim77.github.io/portfolio/)**.

This repository serves as the main index connecting all public web apps, full-stack/PWA projects in separate repositories, interactive demos, UI clones, and the relocated original CSS/JS showcase (`page/index.html`).

---

## Featured Public Projects

### Separate Repository Live Apps
| Project | Live URL | Source Repo | Stack |
| :--- | :--- | :--- | :--- |
| **AudioLab — VocalCut Studio** | [talim77.github.io/audiolab](https://talim77.github.io/audiolab/) | [talim77/audiolab](https://github.com/talim77/audiolab) | React 19, TypeScript, WebGPU/WASM, PWA |
| **LabPro — Pathology Lab System** | [talim77.github.io/labpro](https://talim77.github.io/labpro/) | [talim77/labpro](https://github.com/talim77/labpro) | HTML5, CSS3, JavaScript, IndexedDB, PWA |
| **Patna Biriyani — Restaurant PWA** | [talim77.github.io/Resturants](https://talim77.github.io/Resturants/) | [talim77/Resturants](https://github.com/talim77/Resturants) | Tailwind CSS, JavaScript, Cloud Firestore, PWA |

### Hosted Inside This `portfolio` Repository
| Project | Path in Repo | Description |
| :--- | :--- | :--- |
| **Plumbing & Rooter Service Demo** | `projects/plumbing-demo/index.html` | Interactive local service website with estimator, coupons, brand customizer & booking modals |
| **Starbucks Rewards UI Clone** | `projects/css-starbucks/index.html` | Pure HTML/CSS responsive Starbucks Rewards clone (consolidated from `CSS-Starbucks`) |
| **Monstercat Release Page Clone** | `monstercat.html` | Dark music release landing page built with Tailwind CSS & backdrop blur |
| **Stark Accessibility Library Clone** | `stark.html` | 24-hour responsive Tailwind CSS clone of Stark's Accessibility Library |
| **JS Background Color Changer** | `JavaScript/JS Change bg color.html` | Click-counter RGB generator with auto-contrast text switching |
| **Random Color Generator (JS)** | `projects/js-projects/index.html` | Keyup/click random RGB color card (consolidated from `JS-Projects`) |
| **Original CSS & JS Portfolio (v1)** | `page/index.html` | Relocated v1 portfolio showcase with desktop/mobile previews & dropdown nav |

---

## Key Features
- **1-Click New-Tab Launch:** Every project card uses an accessible stretched-link layout so clicking anywhere on a card opens the live app/demo in a new tab (`target="_blank"`), while the bottom-right repo pill identifies whether it lives in `portfolio` (`In: portfolio`) or a dedicated repo (`Repo: <name>`).
- **Category Filters & Live Search:** Filter by *Web Apps & Sites*, *UI Clones*, or *JS, Practice & Archive*, or press `/` to search by project name, repo, or technology.
- **Preserved Legacy Showcase:** The previous root portfolio page remains intact at [`page/index.html`](page/index.html).

---

## Local Preview
Serve the repository root with any static HTTP server (such as VS Code Live Server, `npx serve .`, or Node/Python static server) and open `index.html`. See [WALKTHROUGH.md](WALKTHROUGH.md) for architecture details.
