/** One case-study template for every project, served at /work/<slug>. */
import { $, $$ } from "../../lib/dom.js";
import { clamp, pad } from "../../lib/utils.js";
import { curtainOut } from "../../core/transitions.js";
import { observe, splitHeading } from "../../core/reveal.js";
import { addScrollTick, requestScrollUpdate } from "../../core/scroll.js";
import { cases, projects } from "../../../data/index.js";
import { paths, projectPath, projectSlug } from "../../lib/paths.js";
import { lightbox } from "../../components/lightbox.js";
import { projectHTML } from "./sections.js";
import { setBeat } from "./viz-animate.js";

/** Index of the project named by the URL, or -1 when the URL names none. */
const currentIndex = () => {
  const slug = projectSlug(location.pathname, location.search);
  return projects.findIndex((p) => p.slug === slug);
};

/** Drive the pinned "film": which story beat is on screen follows the scroll position. */
function bindFilm(beatCount) {
  const film = $("#film");
  const beats = $$(".beat", film);
  const rail = $$(".rail i", film);
  const counter = $("#fc");
  const viz = $(".viz", film);
  const heroImg = $(".proj-hero img");
  let lastBeat = -2;

  addScrollTick(() => {
    const r = film.getBoundingClientRect();
    const vh = innerHeight;
    if (heroImg) {
      // gentle parallax on the hero screenshot
      const hr = heroImg.parentElement.getBoundingClientRect();
      heroImg.style.translate = `0 ${(hr.top + hr.height / 2 - vh / 2) * -0.06}px`;
    }
    if (r.bottom < -vh || r.top > vh * 2) return;
    const progress = clamp((-r.top + vh * 0.25) / (r.height - vh * 0.6), 0, 0.9999);
    const beat = r.top > vh * 0.25 ? -1 : Math.floor(progress * beatCount);
    if (beat === lastBeat) return;
    lastBeat = beat;
    beats.forEach((b, i) => {
      b.classList.toggle("on", i === beat);
      b.classList.toggle("past", i < beat);
    });
    rail.forEach((d, i) => d.classList.toggle("on", i === beat));
    counter.textContent = pad(Math.max(1, beat + 1));
    setBeat(viz, beat);
  });
}

export function init() {
  const idx = currentIndex();
  if (idx < 0) {
    // no such project: show the list instead of someone else's case study
    location.replace(paths.work);
    return;
  }
  const project = projects[idx];
  // an old ?p=<slug> link: show the clean address instead
  history.replaceState(null, "", projectPath(project.slug));
  const cs = cases[project.slug] || {};
  document.title = `${project.title} | Shreya`;

  $("#proj").innerHTML = projectHTML(project, cs, idx);

  // the headlines now exist, so split them (the shared init ran before the page was built)
  splitHeading($(".proj-title"));
  $$(".h2.split", $("#proj")).forEach(splitHeading);
  observe(".rv");
  if ((cs.shots || []).length) lightbox(cs.shots);
  curtainOut();

  bindFilm(project.beats.length);
  requestScrollUpdate();
}
