import { animate, stagger, svg } from "animejs";
import { $$ } from "../../lib/dom.js";

function revealEl(el) {
  const isSvg = el instanceof SVGElement;
  animate(
    el,
    isSvg
      ? { opacity: [0, 1], duration: 500 }
      : { opacity: [0, 1], translateY: [14, 0], duration: 700, ease: "outExpo" },
  );

  const paths = $$("path.draw", el);
  if (paths.length) {
    animate(svg.createDrawable(paths), {
      draw: ["0 0", "0 1"],
      duration: 1300,
      ease: "inOutQuad",
      delay: stagger(140),
    });
  }

  const bars = $$("[data-w]", el);
  if (bars.length) {
    animate(bars, {
      width: ["0%", (t) => t.dataset.w + "%"],
      duration: 900,
      ease: "outExpo",
      delay: stagger(130),
    });
  }
}

/** Show every element up to story beat `k`, and fade out the ones after it. */
export function setBeat(root, k) {
  $$("[data-b]", root).forEach((el) => {
    const shouldShow = +el.dataset.b <= k;
    if (shouldShow && !el._on) {
      el._on = true;
      revealEl(el);
    } else if (!shouldShow && el._on) {
      el._on = false;
      animate(el, { opacity: 0, duration: 300, ease: "outQuad" });
    }
  });
}
