import { animate, createAnimatable } from "animejs";
import { $, $$ } from "../lib/dom.js";
import { clamp, esc, pad, txt } from "../lib/utils.js";
import { shotUrl } from "../lib/assets.js";
import { curtainOut } from "../core/transitions.js";
import { observe } from "../core/reveal.js";
import { cases, projects } from "../../data/index.js";
import { mediaHTML, projURL } from "../components/media.js";

/** The showcase: each project is a big card that stacks over the last as you scroll. */
const showcaseHTML = () =>
  projects
    .map((p, i) => {
      const cs = cases[p.slug] || {};
      const subs = (cs.shots || []).slice(1, 3);
      const metrics = p.beats[p.beats.length - 1].metrics || [];
      return `<article class="show" style="--i:${i};--h:${p.hue}">
        <a class="show-in" href="${projURL(p)}" data-label="${esc(p.title)}" data-cursor="Open">
          <div class="show-copy rv">
            <span class="label">${pad(i + 1)} / ${pad(projects.length)} · ${p.year} · ${esc(p.kind)}</span>
            <h2>${esc(p.title)}</h2>
            <p class="tag">${esc(p.tagline)}</p>
            <div class="metrics">${metrics.map((m) => `<span class="chip">${txt(m)}</span>`).join("")}</div>
            <span class="show-cta">Read the case study <i>↗</i></span>
          </div>
          <div class="show-media rv" style="--d:0.12">
            <div class="sm-main">${mediaHTML(p)}</div>
            ${subs.map((s, k) => `<div class="sm-sub s${k + 1}"><img src="${shotUrl(s.img)}" alt="${esc(s.title)}" loading="lazy" /></div>`).join("")}
          </div>
        </a></article>`;
    })
    .join("");

const indexHTML = () =>
  projects
    .map(
      (p, i) => `<a class="item rv" href="${projURL(p)}" data-label="${esc(p.title)}" data-i="${i}">
      <span class="label">${pad(i + 1)}</span><h3>${esc(p.title)}</h3><div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <span class="label yr">${p.year}</span><span class="arrow">↗</span></a>`,
    )
    .join("");

/** The floating preview that follows the cursor over the index list. */
function bindPeek(list) {
  const peek = $("#peek");
  const follower = createAnimatable(peek, { x: 600, y: 600, rotate: 500, ease: "out(3)" });
  let lastX = 0;
  $$(".item", list).forEach((item) => {
    item.addEventListener("pointerenter", () => {
      peek.innerHTML = mediaHTML(projects[+item.dataset.i]);
      animate(peek, { opacity: 1, scale: [0.6, 1], duration: 500, ease: "outExpo" });
    });
    item.addEventListener("pointerleave", () =>
      animate(peek, { opacity: 0, scale: 0.6, duration: 350, ease: "outQuad" }),
    );
    item.addEventListener("pointermove", (e) => {
      follower.x(e.clientX - 180);
      follower.y(e.clientY - 112);
      follower.rotate(clamp((e.clientX - lastX) * 0.5, -10, 10));
      lastX = e.clientX;
    });
  });
}

export function init() {
  curtainOut();
  $("#work-count").textContent = `(${pad(projects.length)})`;
  $("#shows").innerHTML = showcaseHTML();
  const list = $("#list");
  list.innerHTML = indexHTML();
  observe(".rv");
  bindPeek(list);
}
