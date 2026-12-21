/** The ink curtain that wipes between pages. */
import { animate, utils } from "animejs";
import { $ } from "../lib/dom.js";
import { esc } from "../lib/utils.js";
import { arrivedByCurtain, html, nomo, page } from "../lib/env.js";
import { paths } from "../lib/paths.js";

const labelHTML = (label) => esc(label.replace(/\.$/, "")) + "<em>.</em>";

/** Lift the curtain on arrival (only when we came in through one). */
export function curtainOut() {
  if (!arrivedByCurtain) return;
  const curtain = $("#curtain");
  const curtainLabel = $("#curtain-label");
  curtainLabel.innerHTML = labelHTML(sessionStorage.getItem("tn") || "");
  sessionStorage.removeItem("tn");
  utils.set(curtain, { translateY: "0%" });
  html.classList.remove("tn");
  animate(curtainLabel, {
    opacity: [1, 0],
    translateY: [0, -40],
    duration: 600,
    delay: 450,
    ease: "inQuad",
  });
  animate(curtain, { translateY: ["0%", "-101%"], duration: 1000, delay: 400, ease: "inOutExpo" });
}

function leave(label, href) {
  sessionStorage.setItem("tn", label);
  if (nomo()) {
    location.href = href;
    return;
  }
  const curtain = $("#curtain");
  const curtainLabel = $("#curtain-label");
  curtainLabel.innerHTML = labelHTML(label);
  utils.set(curtainLabel, { opacity: 0, translateY: 40 });
  animate(curtainLabel, {
    opacity: [0, 1],
    translateY: [40, 0],
    duration: 700,
    delay: 350,
    ease: "outExpo",
  });
  animate(curtain, {
    translateY: ["101%", "0%"],
    duration: 800,
    ease: "inOutExpo",
    onComplete: () => {
      location.href = href;
    },
  });
}

/** Intercept internal links so navigation plays the curtain. */
export function initTransitions() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank")
      return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) return;
    e.preventDefault();
    if (page === "home" && href === paths.home) {
      scrollTo({ top: 0 });
      return;
    }
    leave(a.dataset.label || a.textContent.trim().split("\n")[0], href);
  });

  // coming back through the browser's back/forward cache: put the curtain away
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      utils.set($("#curtain"), { translateY: "101%" });
      html.classList.remove("tn");
    }
  });
}
