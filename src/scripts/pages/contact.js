import { animate, stagger, utils } from "animejs";
import { $, $$ } from "../lib/dom.js";
import { esc } from "../lib/utils.js";
import { START } from "../lib/env.js";
import { curtainOut } from "../core/transitions.js";
import { magnetic } from "../core/interactions.js";
import { links, profile } from "../../data/index.js";

export function init() {
  curtainOut();

  const mail = $("#mail");
  mail.href = "mailto:" + profile.email;
  mail.innerHTML = [...profile.email].map((ch) => `<span class="c">${esc(ch)}</span>`).join("");

  utils.set("h1 .ln > span", { translateY: "110%" });
  animate("h1 .ln > span", {
    translateY: ["110%", "0%"],
    duration: 1400,
    delay: stagger(150, { start: START }),
    ease: "outExpo",
  });
  utils.set(mail, { opacity: 0 });
  animate(mail, { opacity: [0, 1], duration: 900, delay: START + 600 });
  magnetic(mail, 0.15);
  mail.addEventListener("pointerenter", () =>
    animate($$(".c", mail), {
      translateY: [0, -8, 0],
      duration: 600,
      delay: stagger(18),
      ease: "outQuad",
    }),
  );

  $("#links").innerHTML = links
    .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
    .join("");

  $("#replay").addEventListener("click", () => {
    sessionStorage.removeItem("intro");
    sessionStorage.removeItem("tn");
    location.href = "index.html";
  });
}
