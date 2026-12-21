/**
 * Page-level environment shared by every module. Browser only: it reads the
 * document as soon as it is imported.
 */
import { engine } from "animejs";

export const html = document.documentElement;
export const page = document.body.dataset.page;

const reducedOS = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True when motion is switched off, by the site toggle or by the OS. */
export const nomo = () => html.classList.contains("nomo") || reducedOS;

/** Fast-forward every animation when motion is off. */
export const applySpeed = () => {
  try {
    engine.speed = nomo() ? 60 : 1;
  } catch {
    /* ignore: the engine is not available */
  }
};

/** The page arrived through the transition curtain, so content should wait for it to lift. */
export const arrivedByCurtain = html.classList.contains("tn");

/** How long (ms) entrance animations wait before starting. */
export const START = arrivedByCurtain ? 1150 : 150;
