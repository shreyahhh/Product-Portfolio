import { stats } from "../../data/index.js";
import { esc } from "../lib/utils.js";

/** The big count-up numbers. `core/reveal.js` animates the `b[data-n]` inside each. */
export const statsHTML = () =>
  stats
    .map(
      (s, i) =>
        `<div class="stat rv" style="--d:${i * 0.1}"><b data-n="${s.n}" data-dec="${s.dec || 0}" data-suffix="${esc(s.suffix)}">0</b><span class="label">${esc(s.label)}</span></div>`,
    )
    .join("");
