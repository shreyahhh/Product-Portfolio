/** Rendering helpers shared by the home, work and project pages. */
import { esc } from "../lib/utils.js";
import { shotUrl } from "../lib/assets.js";
import { projectPath } from "../lib/paths.js";

/** A project's cover: its screenshot, or a generated poster when it has none. */
export const mediaHTML = (p) =>
  p.img
    ? `<div class="shot"><img src="${shotUrl(p.img)}" alt="${esc(p.title)} screenshot" loading="lazy" /></div>`
    : `<div class="shot"><div class="poster" style="--h:${p.hue}"><i></i><i></i><b>${esc(p.poster || p.title)}</b><span>${esc(p.title)}</span></div></div>`;

/** The case-study page URL for a project. */
export const projURL = (p) => projectPath(p.slug);
