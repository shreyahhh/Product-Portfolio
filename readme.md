# Shreya | Product Portfolio

A multi-page, film-inspired portfolio for a Product Manager role. Static HTML, CSS and vanilla JS. No build step.

## Experience

- **One-screen intro.** "hey, i'm shreya." types out, then the pitch ("...so get ready to dive in."), then an iris opens into the site. Runs once per session. Enter, Esc, Space or the Skip button jumps ahead.
- **Ink-curtain page transitions** between pages.
- **Mouse-reactive hero.** A field of "user signals" clusters around the cursor; clicking creates an insight cluster.
- **Project films.** Each project plays as four scroll beats (problem, insight, bet, outcome) with its own animated visual.
- **Motion on/off** and **light/dark** toggles, live IST clock, custom cursor.

## Pages

| Page | File | What it holds |
| --- | --- | --- |
| Home | `index.html` | Intro, hero, selected work, manifesto, stats, page index |
| Work | `work.html` | The best projects as a stack of big cards with real screens, plus an index list |
| Project | `project.html?p=<slug>` | A full case study: overview numbers, scroll-driven film, screen-by-screen walkthrough with a zoom viewer, decisions and trade-offs, live links |
| Journey | `journey.html` | Experience stories as stacking cards, plus timeline |
| About | `about.html` | Story, principles, toolkit, what fuels me |
| Lab | `lab.html` | Smaller builds, filterable |
| Contact | `contact.html` | Email, socials, replay intro |

## Edit the content

All copy lives in [`content.js`](content.js). Anything in `[square brackets]` is a placeholder still to be filled (rendered dimmed).

Each case study has two parts there: the project entry in `projects` (title, tagline, the four story beats) and a block in `cases` keyed by the same slug (overview, big numbers, screens, decisions). To add a screen, drop an image in `assets/shots/` and add it to that project's `shots`.

## Run locally

```bash
python -m http.server 8123
# open http://localhost:8123/index.html
```

## Deploy

Deploys to Vercel (or any static host) as is.

## Stack

- [anime.js v4](https://animejs.com/) (vendored in `vendor/`) for timelines, text splitting, SVG drawing and stagger
- Inter, Instrument Serif, JetBrains Mono, Caveat
- Design reference points: editorial grid layouts with crosshair marks, floating image decks, hover-preview index lists
