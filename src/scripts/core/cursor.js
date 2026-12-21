/** The custom cursor that follows the pointer and grows over `[data-cursor]` targets. */
import { createAnimatable } from "animejs";
import { $ } from "../lib/dom.js";

/** Last known pointer position in viewport coordinates. */
export const mouse = { x: -999, y: -999 };

export function initCursor() {
  const cursor = createAnimatable("#cursor", { x: 420, y: 420, ease: "out(3)" });
  const el = $("#cursor");
  const label = $("span", el);

  addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    document.body.classList.add("has-pointer");
    cursor.x(e.clientX);
    cursor.y(e.clientY);
  });

  addEventListener("pointerover", (e) => {
    const target = e.target.closest("[data-cursor]");
    el.classList.toggle("big", !!target);
    el.classList.toggle("small", !target && !!e.target.closest("a,button,.fuel"));
    if (target) label.textContent = target.dataset.cursor;
  });
}
