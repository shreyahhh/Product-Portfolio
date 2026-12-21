import { animate, stagger, utils } from "animejs";
import { $ } from "../lib/dom.js";
import { esc } from "../lib/utils.js";
import { arrivedByCurtain, html, nomo } from "../lib/env.js";
import { curtainOut } from "../core/transitions.js";
import { observe } from "../core/reveal.js";
import {
  featuredSlugs,
  hero,
  lab,
  manifesto as manifestoText,
  marquee as marqueeItems,
  projects,
} from "../../data/index.js";
import { mediaHTML, projURL } from "../components/media.js";
import { statsHTML } from "../components/stats.js";
import { marquee } from "../components/marquee.js";
import { manifesto } from "../components/manifesto.js";
import { initField } from "../components/hero-field.js";
import { playIntro } from "../components/intro.js";

const featured = featuredSlugs.map((slug) => projects.find((p) => p.slug === slug));

const featuredHTML = () =>
  featured
    .map(
      (
        p,
        i,
      ) => `<a class="feat-card rv" style="--d:${i * 0.1}" href="${projURL(p)}" data-label="${esc(p.title)}" data-cursor="View">
      ${mediaHTML(p)}<div class="feat-meta"><h3>${esc(p.title)}</h3><span class="label">${p.year}</span></div><p class="tag">${esc(p.tagline)}</p></a>`,
    )
    .join("");

const pageIndexHTML = () =>
  [
    ["01", "Work", "work.html", `${projects.length} projects`],
    ["02", "Journey", "journey.html", "Stories and timeline"],
    ["03", "About", "about.html", "How I think"],
    ["04", "Lab", "lab.html", `${lab.length} experiments`],
    ["05", "Contact", "contact.html", "Say hello"],
  ]
    .map(
      ([n, title, href, sub]) =>
        `<a class="row rv" href="${href}" data-label="${title}"><span class="label">${n}</span><h3>${title}</h3><span class="label">${sub}</span><span class="arrow">↗</span></a>`,
    )
    .join("");

export function init() {
  $("#hero-title").innerHTML = hero.lines
    .map((l) => `<span class="ln"><span>${l}</span></span>`)
    .join("");
  $("#hero-sub").textContent = hero.sub;
  $("#hero-hint").textContent = hero.hint;
  $("#hero-year").textContent = "Portfolio " + new Date().getFullYear();
  marquee($("#marquee"), marqueeItems);
  $("#stats").innerHTML = statsHTML();
  $("#feat").innerHTML = featuredHTML();
  $("#rows").innerHTML = pageIndexHTML();

  manifesto($("#manifesto"), $("#manifesto-text"), manifestoText);
  observe(".rv");
  initField($("#field"));
  utils.set("#hero-title .ln > span", { translateY: "105%" });
  utils.set([".hero-top", ".hero-foot", "#field"], { opacity: 0 });

  const heroIn = () => {
    animate("#hero-title .ln > span", {
      translateY: ["105%", "0%"],
      duration: 1400,
      delay: stagger(140),
      ease: "outExpo",
    });
    animate([".hero-top", ".hero-foot"], {
      opacity: [0, 1],
      duration: 1200,
      delay: 700,
      ease: "outQuad",
    });
    animate("#field", { opacity: [0, 1], duration: 1800, delay: 300, ease: "outQuad" });
  };

  if (html.classList.contains("intro")) {
    playIntro(heroIn);
  } else {
    curtainOut();
    setTimeout(heroIn, nomo() ? 0 : arrivedByCurtain ? 1000 : 100);
  }
}
