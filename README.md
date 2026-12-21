# Shreya | Product Portfolio

A multi-page, film-inspired portfolio for a Product Manager role. Built with [Vite](https://vite.dev/) and vanilla JavaScript (ES modules). No framework.

## Experience

- **Straight into the work.** No intro screen: the hero headline reveals as soon as the page loads.
- **Ink-curtain page transitions** between pages.
- **Mouse-reactive hero.** A field of "user signals" clusters around the cursor; clicking creates an insight cluster.
- **Project films.** Each project plays as four scroll beats (problem, insight, bet, outcome) with its own animated visual.
- **Case studies** with a screen-by-screen walkthrough and a zoom viewer.
- **Motion on/off** and **light/dark** toggles (both remembered), live IST clock, custom cursor.

## Getting started

Requires Node 20.19+ (see [`.nvmrc`](.nvmrc); `nvm use` picks the right one).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command                | What it does                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Dev server with hot reload                                       |
| `npm run build`        | Production build into `dist/`                                    |
| `npm run preview`      | Serve the production build locally                               |
| `npm test`             | Unit and content-integrity tests ([Vitest](https://vitest.dev/)) |
| `npm run lint`         | [ESLint](https://eslint.org/)                                    |
| `npm run format`       | Format everything with [Prettier](https://prettier.io/)          |
| `npm run format:check` | Fail if anything is unformatted (what CI runs)                   |
| `npm run check`        | Lint, format check, tests and build: run this before a PR        |

A pre-commit hook ([husky](https://typicode.github.io/husky/) + lint-staged) lints and formats staged files.

## Project structure

```
.
├── src/                    Vite root: everything that ships
│   ├── *.html              One entry per page (index, work, project, journey, about, lab, contact)
│   ├── partials/           Shared <head> and page chrome, injected into every page
│   ├── data/               All the copy: projects, case studies, lab, journey, about
│   ├── scripts/            Behaviour (ES modules)
│   │   ├── main.js         Entry point shared by every page
│   │   ├── lib/            Pure helpers and environment (utils, dom, env, assets)
│   │   ├── core/           Site-wide systems (scroll, reveal, transitions, cursor)
│   │   ├── components/     Reusable pieces (shell, lightbox, hero field, marquee ...)
│   │   └── pages/          One module per page, loaded on demand
│   ├── styles/             CSS split by area, assembled by main.css
│   └── assets/shots/       Product screenshots
├── public/                 Copied as is: favicon, robots.txt
├── config/pages.js         The list of pages (feeds the build, the <head> and the tests)
├── tests/                  Vitest tests
├── docs/                   Architecture and content guides
└── .github/                CI, Dependabot, PR template
```

More detail in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Editing content

All copy lives in [`src/data/`](src/data), not in the page code. Anything in `[square brackets]` is a placeholder still to be filled in and is rendered dimmed on the site. See [docs/CONTENT.md](docs/CONTENT.md) for how to add a project, a case study or a screenshot.

## Pages

| Page    | URL            | Source             | What it holds                                                                                                 |
| ------- | -------------- | ------------------ | ------------------------------------------------------------------------------------------------------------- |
| Home    | `/`            | `src/index.html`   | Hero, selected work, manifesto, stats, page index                                                             |
| Work    | `/work`        | `src/work.html`    | The best projects as a stack of big cards with real screens, plus an index list                               |
| Project | `/work/<slug>` | `src/project.html` | A full case study: numbers, scroll-driven film, screen-by-screen walkthrough, decisions and trade-offs, links |
| Journey | `/journey`     | `src/journey.html` | Experience stories as stacking cards, plus a timeline                                                         |
| About   | `/about`       | `src/about.html`   | Story, principles, toolkit, what fuels me                                                                     |
| Lab     | `/lab`         | `src/lab.html`     | Smaller builds, filterable                                                                                    |
| Contact | `/contact`     | `src/contact.html` | Email and socials                                                                                             |

URLs never show `.html`. Old `.html` and `?p=` links still work and tidy themselves up. See [Clean URLs](docs/ARCHITECTURE.md#clean-urls).

## Deploy

Deploys to Vercel as is: [`vercel.json`](vercel.json) sets the build, security headers and long-lived caching for hashed assets. Any static host works; publish the `dist/` folder.

## Stack

- [anime.js v4](https://animejs.com/) for timelines, text splitting, SVG drawing and stagger. Pinned to 4.5.x because v5 changes the API.
- [Vite](https://vite.dev/) with `vite-plugin-handlebars` for the shared page partials
- Bricolage Grotesque (headlines), Inter (body), Fraunces (italic accents), DM Mono (labels) and Caveat (asides), from Google Fonts
- Vitest, ESLint, Prettier, husky, lint-staged; GitHub Actions for CI
