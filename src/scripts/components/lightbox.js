/** Click any screen to see it full size, then use the arrows or keys to move between screens. */
import { animate } from "animejs";
import { $, $$ } from "../lib/dom.js";
import { esc, pad } from "../lib/utils.js";
import { shotUrl } from "../lib/assets.js";

export function lightbox(shots) {
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Screenshot viewer");
  lb.innerHTML = `<button class="lb-x" aria-label="Close viewer">Close</button>
    <button class="lb-p" aria-label="Previous screen">←</button><button class="lb-n" aria-label="Next screen">→</button>
    <figure><img alt="" /><figcaption></figcaption></figure>`;
  document.body.appendChild(lb);

  const img = $("img", lb);
  const caption = $("figcaption", lb);
  let i = 0;
  let isOpen = false;
  let opener = null;

  const show = (k) => {
    i = (k + shots.length) % shots.length;
    img.src = shotUrl(shots[i].img);
    img.alt = shots[i].title;
    caption.innerHTML = `<span class="label">${pad(i + 1)} / ${pad(shots.length)}</span>${esc(shots[i].title)}`;
  };

  const open = (k, from) => {
    show(k);
    isOpen = true;
    opener = from;
    lb.classList.add("on");
    document.body.classList.add("locked");
    animate(lb, { opacity: [0, 1], duration: 300, ease: "outQuad" });
    animate($("figure", lb), {
      scale: [0.94, 1],
      translateY: [24, 0],
      duration: 700,
      ease: "outExpo",
    });
    $(".lb-x", lb).focus();
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    document.body.classList.remove("locked");
    animate(lb, {
      opacity: 0,
      duration: 220,
      ease: "outQuad",
      onComplete: () => lb.classList.remove("on"),
    });
    if (opener) opener.focus();
  };

  $$(".wfig").forEach((b) => b.addEventListener("click", () => open(+b.dataset.zoom, b)));
  $(".lb-x", lb).addEventListener("click", close);
  $(".lb-p", lb).addEventListener("click", (e) => {
    e.stopPropagation();
    show(i - 1);
  });
  $(".lb-n", lb).addEventListener("click", (e) => {
    e.stopPropagation();
    show(i + 1);
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.tagName === "FIGURE") close();
  });
  addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "ArrowRight") show(i + 1);
  });
}
