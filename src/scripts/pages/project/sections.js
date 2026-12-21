/** HTML builders for each section of a case-study page. */
import { esc, hostOf, pad, txt } from "../../lib/utils.js";
import { shotUrl } from "../../lib/assets.js";
import { projects } from "../../../data/index.js";
import { paths } from "../../lib/paths.js";
import { mediaHTML, projURL } from "../../components/media.js";
import { VIZ, VIZ_CAP } from "./viz-templates.js";

const chrome = (host) => `<div class="chrome"><i></i><i></i><i></i><span>${esc(host)}</span></div>`;

const sectionHead = (label, heading, right) =>
  `<div class="sec-head"><div><p class="label" style="margin-bottom:18px">${label}</p><h2 class="h2 split">${heading}</h2></div>${right ? `<span class="label">${right}</span>` : ""}</div>`;

const numbersHTML = (numbers = []) =>
  numbers
    .map(
      (m, i) =>
        `<div class="num rv" style="--d:${i * 0.08}"><b ${m.t ? "" : `data-n="${m.n}" data-dec="0" data-suffix="${esc(m.suffix || "")}"`}>${m.t ? esc(m.t) : "0"}</b><span>${esc(m.label)}</span></div>`,
    )
    .join("");

const screensHTML = (shots, host) =>
  `<section class="walk" id="walk">${sectionHead("Inside the product", "Real screens, <em>real thinking.</em>", `${pad(shots.length)} screens`)}
    ${shots
      .map(
        (s, i) => `<figure class="wrow${i % 2 ? " flip" : ""}">
      <button class="wfig rv" data-zoom="${i}" data-cursor="Zoom" aria-label="Zoom into screen ${i + 1}">${chrome(host)}<img src="${shotUrl(s.img)}" alt="${esc(s.title)}" loading="lazy" /></button>
      <figcaption class="wcap rv"><span class="label">Screen ${pad(i + 1)} / ${pad(shots.length)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></figcaption></figure>`,
      )
      .join("")}
  </section>`;

const boardHTML = (board) =>
  `<section class="walk" id="walk">${sectionHead("The journey map", "Stage by stage, <em>where they leave.</em>", `${board.filter((b) => b.drop).length} drop-off points`)}
    <div class="board">${board
      .map(
        (b, i) =>
          `<div class="bcol rv${b.drop ? " has-drop" : ""}" style="--d:${i * 0.07}"><span class="label">${pad(i + 1)}</span><h3>${esc(b.stage)}</h3><p class="bnote">${esc(b.note)}</p>${b.drop ? `<p class="bdrop"><i></i>${esc(b.drop)}</p>` : ""}<p class="bfix"><span class="label">Fix</span>${esc(b.fix)}</p></div>`,
      )
      .join("")}</div>
  </section>`;

const decisionsHTML = (decisions) =>
  `<section class="decide">${sectionHead("Product thinking", "Decisions, <em>and trade-offs.</em>")}
    <div class="dgrid">${decisions
      .map(
        (d, i) =>
          `<div class="dcard rv" style="--d:${(i % 2) * 0.08}"><span class="dtag t-${d.tag.toLowerCase().replace(/\s+/g, "")}">${esc(d.tag)}</span><p>${esc(d.text)}</p></div>`,
      )
      .join("")}</div>
  </section>`;

const linksHTML = (links) =>
  `<section class="try"><p class="label" style="margin-bottom:20px">Take a look</p>
    ${links
      .map(
        (l) =>
          `<a class="try-row rv" href="${esc(l.href)}" target="_blank" rel="noopener" data-cursor="Open"><h3>${esc(l.label)}</h3><span class="label">${esc(hostOf(l.href))}</span><i>↗</i></a>`,
      )
      .join("")}
  </section>`;

/** The full case-study page body for project `p` (at position `idx` in the list). */
export function projectHTML(p, cs, idx) {
  const nextProject = projects[(idx + 1) % projects.length];
  const beatCount = p.beats.length;
  const shots = cs.shots || [];
  const host = hostOf(p.links[0].href, "github.com/shreyahhh");

  const walkthrough = shots.length ? screensHTML(shots, host) : cs.board ? boardHTML(cs.board) : "";
  const decisions = (cs.decisions || []).length ? decisionsHTML(cs.decisions) : "";

  return `
    <section class="proj-head">
      <div class="proj-top label"><a href="${paths.work}" data-label="Work">← All work</a><span><b>${pad(idx + 1)}</b> / ${pad(projects.length)} · ${p.year} · ${esc(p.kind)}</span></div>
      <h1 class="proj-title split">${esc(p.title)}</h1>
      <div class="proj-info">
        <p class="tag rv">${esc(p.tagline)}</p>
        <dl class="rv">${Object.entries(p.meta)
          .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${txt(v)}</dd></div>`)
          .join("")}</dl>
        <div class="rv"><p class="label" style="margin-bottom:10px">Take a look</p><div class="pj-links">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div></div>
      </div>
    </section>
    <div class="proj-hero rv">${chrome(host)}${mediaHTML(p)}</div>
    <section class="case-over">
      <div class="co-text rv"><p class="label" style="margin-bottom:18px">Overview</p><p class="co-lede">${txt(cs.overview || p.tagline)}</p></div>
      <div class="co-nums">${numbersHTML(cs.numbers)}</div>
    </section>
    <section class="film" style="--beats:${beatCount}" id="film">
      <div class="film-stick">
        <div>
          <div class="film-count"><b id="fc">01</b><span>/ ${pad(beatCount)}</span></div>
          <div class="beats">${p.beats
            .map(
              (b) => `<div class="beat"><p class="label">${esc(b.label)}</p><p>${txt(b.text)}</p>
            ${b.metrics ? `<div class="metrics">${b.metrics.map((m) => `<span class="chip">${txt(m)}</span>`).join("")}</div>` : ""}</div>`,
            )
            .join("")}</div>
        </div>
        <div class="viz" data-cap="${VIZ_CAP[p.viz]}">${VIZ[p.viz]()}</div>
        <div class="rail">${p.beats.map(() => "<i></i>").join("")}</div>
      </div>
    </section>
    ${walkthrough}
    ${decisions}
    ${linksHTML(p.links)}
    <a class="next" href="${projURL(nextProject)}" data-label="${esc(nextProject.title)}" data-cursor="Next">
      <p class="label" style="margin-bottom:24px">Next project · ${pad(((idx + 1) % projects.length) + 1)}</p>
      <h2>${esc(nextProject.title)} <em>→</em></h2>
    </a>`;
}
