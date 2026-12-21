# Editing content

All copy is in [`src/data/`](../src/data). You should never need to touch the page scripts to change words, numbers or links.

| File          | Holds                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------ |
| `profile.js`  | Name, email, location, hero text, stats, skills marquee, manifesto, contact links          |
| `projects.js` | The projects (title, tagline, four story beats, links) and which ones are featured on home |
| `cases.js`    | The long-form case study for each project, keyed by the same slug                          |
| `lab.js`      | Smaller builds and hackathons                                                              |
| `journey.js`  | Experience stories and the timeline                                                        |
| `about.js`    | What I'm up to now, principles, what fuels me                                              |

Anything in `[square brackets]` is a placeholder. It is rendered dimmed so it stays easy to spot.

After editing, run `npm test`. The content tests catch typos in slugs, missing images and broken links.

## Add a project

1. Add an entry to `projects` in `projects.js`. Copy an existing one. Required: `slug`, `viz`, `year`, `hue`, `kind`, `tags`, `title`, `tagline`, `meta`, `links` and four `beats`.
2. `viz` picks the animated visual beside the story. It must be one of `auth`, `journey`, `energy`, `zoning`, `journal`. To add a new one, add a template to `src/scripts/pages/project/viz-templates.js` and a caption in `VIZ_CAP`.
3. To show it on the home page, add its slug to `featuredSlugs`.
4. Optional: add a case study (below).

## Add a case study

Add a block to `cases` in `cases.js`, using the project's slug as the key:

- `overview`: the short version, shown under the hero image
- `numbers`: big figures. Use `n` (counts up, with optional `suffix`) or `t` for plain text
- `shots`: real screens, each `{ img, title, text }`
- `decisions`: each `{ tag, text }`. `tag` is one of `Built`, `Held back`, `Learned`, `Risk`, `Caveat`
- `board`: instead of `shots`, a stage-by-stage journey map

## Add a screenshot

1. Drop the image in `src/assets/shots/`.
2. Refer to it by **file name only** in the data (`img: "my-shot.jpg"`), not by path.

Keep images around 1600px wide and under ~400 KB. `npm test` fails if a name does not match a file.
