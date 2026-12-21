/**
 * Entry point, shared by every page. Builds the shared shell (header, footer,
 * transitions, cursor, scroll and reveal systems) and then hands over to the
 * module for the current page, picked by `<body data-page>`.
 */
import { applySpeed, page } from "./lib/env.js";
import { initShell } from "./components/shell.js";
import { initTransitions } from "./core/transitions.js";
import { initCursor } from "./core/cursor.js";
import { initScroll } from "./core/scroll.js";
import { initReveal } from "./core/reveal.js";
import { pages } from "./pages/index.js";

applySpeed();
initShell();
initTransitions();
initCursor();
initScroll();
initReveal();

const loadPage = pages[page];
if (!loadPage) throw new Error(`No page module registered for data-page="${page}"`);
loadPage().then((module) => module.init());
