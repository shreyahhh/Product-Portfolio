# Architecture

A static, multi-page site. Every page is a plain HTML file that loads one shared script; that script builds the shared chrome and then runs the module for the current page. Pages are rendered by JavaScript from the data in `src/data/`, so the HTML files are mostly empty containers.

## How a page loads

```
page.html  ──►  scripts/main.js
                  1. applySpeed()        honour motion on/off and prefers-reduced-motion
                  2. initShell()         header, footer, menu, theme + motion toggles
                  3. initTransitions()   ink curtain between pages
                  4. initCursor()        custom cursor
                  5. initScroll()        one shared rAF-throttled scroll loop
                  6. initReveal()        reveal-on-scroll and split headlines
                  7. pages[body.dataset.page]().then(m => m.init())
```

Step 7 is a dynamic `import()`, so each page's code is its own chunk and visitors only download what they open.

## Layers

Dependencies point downwards only: a layer never imports from one above it.

| Layer      | Folder                    | Rule                                                                                        |
| ---------- | ------------------------- | ------------------------------------------------------------------------------------------- |
| Pages      | `src/scripts/pages/`      | One module per page, exports `init()`. Composes components, reads data.                     |
| Components | `src/scripts/components/` | Reusable UI pieces (shell, lightbox, hero field, marquee ...).                              |
| Core       | `src/scripts/core/`       | Site-wide systems with shared state (scroll, reveal, transitions, cursor).                  |
| Lib        | `src/scripts/lib/`        | `utils.js` and `dom.js` are pure. `env.js` reads the document. `assets.js` resolves images. |
| Data       | `src/data/`               | Plain objects and arrays. No imports from `scripts/`.                                       |

Anything that can be a pure function lives in `lib/utils.js` or in a template module (for example `pages/project/viz-templates.js`) so it can be unit tested without a browser.

## Pages and the `<head>`

`config/pages.js` is the single list of pages. It is used by:

- `vite.config.js`, to create one build entry per page
- `src/partials/head.html`, which renders each page's `<title>`, description and Open Graph tags
- `tests/pages.test.js`, which checks every page is wired up

To add a page:

1. Add an entry to `config/pages.js`, including its public `path` (for example `/colophon`).
2. Copy an existing `src/*.html` file and change `data-page` and the `<main>` content.
3. Create `src/scripts/pages/<name>.js` exporting `init()` and register it in `src/scripts/pages/index.js`.
4. Add the path to `src/scripts/lib/paths.js`, and to the `NAV` list in `src/scripts/components/shell.js` if it should be in the header.
5. If the path has a `:param` (like `/work/:slug`), add a matching rewrite to `vercel.json`.

The tests fail until all of these agree.

## Clean URLs

The address bar shows `/work` and `/work/emote`, never `.html`.

- **Links** are built from `src/scripts/lib/paths.js`, never from file names.
- **Production (Vercel):** `cleanUrls` in `vercel.json` serves `work.html` at `/work` and redirects `/work.html` to it. A rewrite serves every `/work/<slug>` from the one `project.html` template.
- **Dev and preview:** `config/clean-urls.js` is a small Vite plugin that does the same, using the `path` of each page in `config/pages.js`.
- **Project page:** it reads the slug from the URL. An unknown slug redirects to `/work`, and an old `?p=<slug>` link is rewritten to the clean address.

`tests/routes.test.js` checks that `paths.js`, `config/pages.js` and `vercel.json` agree.

## Styles

`src/styles/main.css` imports the other files in order. **Order matters**: later files override earlier ones, and `responsive.css` deliberately sits before `case-study.css`.

| File                                      | Holds                                                       |
| ----------------------------------------- | ----------------------------------------------------------- |
| `tokens.css`                              | Design tokens (colour, type scale, spacing), light and dark |
| `base.css`                                | Reset, element defaults, `.label`, `.rv` and friends        |
| `shell.css`                               | Curtain, floating header, cursor, footer                    |
| `home.css`, `work.css`, `project.css` ... | One file per page                                           |
| `responsive.css`, `case-study.css`        | Breakpoints, then the case-study sections                   |

The look is controlled from `tokens.css`: colours (`--paper`, `--ink`, `--accent`, `--curtain`), fonts (`--font-display`, `--font-body`, `--font-accent`, `--font-mono`) and corner radius (`--radius`). To retune the brand, change those variables (and the Google Fonts link in `src/partials/head.html`); no other stylesheet hard-codes a font name or the accent colour.

Theme is a `data-theme` attribute on `<html>`; "motion off" is a `nomo` class. Both are set by an inline script in the head before first paint, so there is no flash.

## Images

Screenshots live in `src/assets/shots/`. Data files refer to them by file name only (`img: "authpilot.jpg"`). `lib/assets.js` resolves the name to a hashed URL at build time using `import.meta.glob`, so renaming or deleting a file is caught by the tests instead of showing a broken image.

## Animation

Animation uses [anime.js v4](https://animejs.com/), imported from `animejs`. It is pinned to `~4.5.0`; v5 changes the API this code uses. When motion is off (the toggle or `prefers-reduced-motion`), `applySpeed()` fast-forwards the engine instead of removing animations, so the end state is always the same.

## Testing

- `tests/utils.test.js`: the pure helpers.
- `tests/content.test.js`: content integrity (unique slugs, every referenced image exists, links are https, every case study belongs to a project ...).
- `tests/pages.test.js`: pages, config and script modules agree.

Visual and interaction behaviour is checked by hand: run `npm run build && npm run preview` and click through.

## CI

`.github/workflows/ci.yml` runs lint, format check, tests and build on every push to `main` or `develop` and on every pull request.
