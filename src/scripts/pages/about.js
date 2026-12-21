import { $, $$ } from "../lib/dom.js";
import { esc, txt } from "../lib/utils.js";
import { curtainOut } from "../core/transitions.js";
import { observe } from "../core/reveal.js";
import {
  fuels,
  manifesto as manifestoText,
  marquee as skills,
  now,
  principles,
} from "../../data/index.js";
import { manifesto } from "../components/manifesto.js";

const nowHTML = () =>
  [
    ["Building", now.building],
    ["Learning", now.learning],
    ["Reading", now.reading],
  ]
    .map(
      ([label, text], i) =>
        `<div class="rv" style="--d:${i * 0.1}"><span class="label"><b>${label}</b></span><p>${txt(text)}</p></div>`,
    )
    .join("");

const principlesHTML = () =>
  principles
    .map(
      (p, i) =>
        `<div class="principle rv" style="--d:${(i % 2) * 0.1}"><span class="n">${p.n}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`,
    )
    .join("");

const fuelsHTML = () =>
  fuels
    .map(
      (f) =>
        `<div class="fuel" style="--h:${f.hue}" tabindex="0"><span class="n">${f.n}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`,
    )
    .join("");

export function init() {
  curtainOut();
  manifesto($("#manifesto"), $("#manifesto-text"), manifestoText);
  $("#now").innerHTML = nowHTML();
  $("#principles").innerHTML = principlesHTML();
  $("#chips").innerHTML = skills.map((m) => `<span class="rv">${esc(m)}</span>`).join("");
  $("#fuels").innerHTML = fuelsHTML();

  // tap a card to open it; only one is open at a time
  $$(".fuel").forEach((el) =>
    el.addEventListener("click", () => {
      const wasOpen = el.classList.contains("open");
      $$(".fuel").forEach((x) => x.classList.remove("open"));
      if (!wasOpen) el.classList.add("open");
    }),
  );
  observe(".rv");
}
