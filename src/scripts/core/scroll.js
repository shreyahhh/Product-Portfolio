/**
 * One shared, rAF-throttled scroll loop. Pages register a "tick" and it runs
 * at most once per frame on scroll and resize.
 */
const ticks = [];
let ticking = false;

const frame = () => {
  ticking = false;
  ticks.forEach((fn) => fn());
};

/** Ask for the registered ticks to run on the next frame. */
export const requestScrollUpdate = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
};

/** Register a function to run on every scroll frame. */
export const addScrollTick = (fn) => ticks.push(fn);

export function initScroll() {
  addEventListener("scroll", requestScrollUpdate, { passive: true });
  addEventListener("resize", requestScrollUpdate);
}
