/** Small pointer interactions shared by several pages. */
import { createAnimatable } from "animejs";

/** Pull an element toward the pointer while it hovers. */
export function magnetic(el, strength = 0.35) {
  const m = createAnimatable(el, { x: 500, y: 500, ease: "out(3)" });
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    m.x((e.clientX - r.left - r.width / 2) * strength);
    m.y((e.clientY - r.top - r.height / 2) * strength * 1.4);
  });
  el.addEventListener("pointerleave", () => {
    m.x(0);
    m.y(0);
  });
}

/** Tilt a card in 3D toward the pointer and expose the pointer position as --px/--py. */
export function tilt(card, max = 12) {
  const t = createAnimatable(card, { rotateX: 500, rotateY: 500, ease: "out(3)" });
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    t.rotateY((px - 0.5) * max);
    t.rotateX(-(py - 0.5) * max);
    card.style.setProperty("--px", px * 100 + "%");
    card.style.setProperty("--py", py * 100 + "%");
  });
  card.addEventListener("pointerleave", () => {
    t.rotateX(0);
    t.rotateY(0);
  });
}
