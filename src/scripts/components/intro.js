/** The intro: one screen. "hey, i'm shreya." Then the pitch. Then in. */
import { animate, createTimeline, splitText, stagger, utils } from "animejs";
import { $ } from "../lib/dom.js";
import { pad } from "../lib/utils.js";
import { html, nomo } from "../lib/env.js";

const TOTAL_MS = 9800;

/** @param {() => void} done called once the iris is half open, so the page can start animating in */
export function playIntro(done) {
  const intro = $("#intro");
  sessionStorage.removeItem("tn");
  document.body.classList.add("locked");

  const hey = splitText("#i-hey", { chars: { class: "c" } });
  const pitch = splitText("#i-pitch", { words: { class: "w" } });
  utils.set(hey.chars, { opacity: 0 });
  utils.set(pitch.words, { opacity: 0 });

  let finished = false;
  const counter = { v: 0 };
  const counterEl = $("#i-count");
  animate("#i-bar", { scaleX: [0, 1], duration: TOTAL_MS, ease: "linear" });
  animate(counter, {
    v: 100,
    duration: TOTAL_MS,
    ease: "linear",
    onUpdate: () => {
      counterEl.textContent = pad(Math.round(counter.v));
    },
  });

  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.set("#i-hey", { opacity: 1 }, 800)
    .add(
      hey.chars,
      {
        opacity: [0, 1],
        color: ["#ff4b2b", "#f1f0ec"],
        duration: 360,
        delay: stagger(80),
        ease: "linear",
      },
      800,
    )
    .add(
      "#i-hey",
      { opacity: 0, translateY: -18, filter: "blur(10px)", duration: 650, ease: "inQuad" },
      3300,
    )
    .set("#i-pitch", { opacity: 1 }, 3900)
    .add(
      pitch.words,
      {
        opacity: [0, 1],
        translateY: [26, 0],
        filter: ["blur(12px)", "blur(0px)"],
        duration: 900,
        delay: stagger(95),
      },
      3900,
    )
    .call(() => reveal(), 8700);

  function reveal(fast) {
    if (finished) return;
    finished = true;
    tl.pause();
    sessionStorage.setItem("intro", "1");
    const dur = nomo() ? 1 : fast ? 900 : 1900;
    const max = Math.hypot(innerWidth, innerHeight) / 2 + 120;
    const state = { r: 0 };
    intro.classList.add("iris");
    animate("#i-pitch", { scale: [1, 1.12], opacity: [1, 0], duration: dur * 0.6, ease: "inQuad" });
    animate("#i-hey", { opacity: 0, duration: 300 });
    animate(state, {
      r: max,
      duration: dur,
      ease: "inOutCubic",
      onUpdate: () => intro.style.setProperty("--r", state.r + "px"),
      onComplete: () => {
        intro.classList.add("gone");
        html.classList.remove("intro");
        document.body.classList.remove("locked");
      },
    });
    setTimeout(done, dur * 0.5);
  }

  $("#skip").addEventListener("click", () => reveal(true));
  addEventListener("keydown", (e) => {
    if (!finished && ["Enter", "Escape", " "].includes(e.key)) {
      e.preventDefault();
      reveal(true);
    }
  });
  if (nomo()) reveal(true);
}
