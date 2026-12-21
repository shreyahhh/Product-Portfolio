import { animate, stagger } from "animejs";
import { $, $$ } from "../lib/dom.js";
import { esc } from "../lib/utils.js";
import { curtainOut } from "../core/transitions.js";
import { observe } from "../core/reveal.js";
import { tilt } from "../core/interactions.js";
import { lab } from "../../data/index.js";

const filtersHTML = () =>
  ["All", ...new Set(lab.map((l) => l.tag))]
    .map(
      (t, i) =>
        `<button class="${i ? "" : "on"}" data-t="${esc(t)}" type="button">${esc(t)}</button>`,
    )
    .join("");

const cardsHTML = () =>
  lab
    .map(
      (
        l,
        i,
      ) => `<a class="lab-card rv" style="--d:${(i % 3) * 0.08}" href="${esc(l.href)}" target="_blank" rel="noopener" data-tag="${esc(l.tag)}" data-cursor="Open">
      <div><span class="label"><b>${esc(l.tag)}</b></span><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p></div><span class="go">↗</span></a>`,
    )
    .join("");

export function init() {
  curtainOut();
  $("#filters").innerHTML = filtersHTML();
  $("#lab").innerHTML = cardsHTML();
  $$(".lab-card").forEach((card) => tilt(card, 10));
  observe(".rv");

  $("#filters").addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    $$("#filters button").forEach((x) => x.classList.toggle("on", x === button));
    const tag = button.dataset.t;
    $$(".lab-card").forEach((card) => {
      if (tag === "All" || card.dataset.tag === tag) {
        card.style.display = "";
        animate(card, {
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 700,
          ease: "outExpo",
          delay: stagger(50),
        });
      } else {
        card.style.display = "none";
      }
    });
  });
}
