/** Reveal-on-scroll: `.rv` blocks, split headlines and count-up numbers. */
import { animate, splitText, stagger, utils } from "animejs";
import { $, $$ } from "../lib/dom.js";
import { esc } from "../lib/utils.js";
import { START } from "../lib/env.js";

const splits = new Map();

// Words are clipped by their parent, so give descenders a little room.
const fixClip = (words) =>
  words.forEach((w) => {
    const p = w.parentElement;
    if (p && p !== w.closest("h1,h2,h3")) {
      p.style.paddingBottom = "0.16em";
      p.style.marginBottom = "-0.16em";
    }
  });

function countUp(b) {
  const to = +b.dataset.n;
  const dec = +b.dataset.dec;
  const suffix = b.dataset.suffix;
  const o = { v: 0 };
  animate(o, {
    v: to,
    duration: 1600,
    ease: "outExpo",
    onUpdate: () => {
      b.innerHTML = o.v.toFixed(dec) + (suffix ? `<em>${esc(suffix)}</em>` : "");
    },
  });
}

const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);

      const split = splits.get(el);
      if (split) {
        animate(split.words, {
          translateY: ["118%", "0%"],
          duration: 1100,
          ease: "outExpo",
          delay: stagger(70, { start: el.matches("h1") ? START : 0 }),
        });
      }

      if (el.matches(".rv")) {
        const offset = (parseFloat(el.style.getPropertyValue("--d")) || 0) * 1000;
        animate(el, {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 900,
          ease: "outExpo",
          delay: offset + (el.closest(".page-head") ? START + 300 : 0),
        });
        const counter = $("b[data-n]", el);
        if (counter) countUp(counter);
      }
    }),
  { threshold: 0.2 },
);

/** Watch every element matching `selector` and animate it in when it scrolls into view. */
export const observe = (selector, root = document) =>
  $$(selector, root).forEach((el) => io.observe(el));

/** Split a headline into clipped words that rise in when it scrolls into view. */
export function splitHeading(el) {
  const split = splitText(el, { words: { wrap: "clip" } });
  fixClip(split.words);
  utils.set(split.words, { translateY: "118%" });
  splits.set(el, split);
  io.observe(el);
}

export function initReveal() {
  $$("h1.split, .h2.split").forEach(splitHeading);
}
