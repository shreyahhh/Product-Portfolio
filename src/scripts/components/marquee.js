import { animate } from "animejs";
import { esc } from "../lib/utils.js";

/** An endlessly scrolling ticker. The items are doubled so the loop is seamless. */
export function marquee(el, items) {
  const spans = items.map((x) => `<span>${esc(x)}</span>`).join("");
  el.innerHTML = spans + spans;
  animate(el, { translateX: ["0%", "-50%"], duration: 42000, ease: "linear", loop: true });
}
