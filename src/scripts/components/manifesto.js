import { $$ } from "../lib/dom.js";
import { clamp, esc } from "../lib/utils.js";
import { addScrollTick } from "../core/scroll.js";

/** A paragraph whose words light up one by one as the sticky section scrolls. */
export function manifesto(host, textEl, text) {
  textEl.innerHTML = text
    .split(" ")
    .map((w) => `<span class="w">${esc(w)}</span>`)
    .join(" ");
  const words = $$(".w", textEl);
  addScrollTick(() => {
    const r = host.getBoundingClientRect();
    const vh = innerHeight;
    const progress = clamp(-r.top / (r.height - vh), 0, 1);
    const lit = Math.ceil(clamp(progress * 1.2, 0, 1) * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
  });
}
