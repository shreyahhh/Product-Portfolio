/** Pure helpers with no DOM access, so they are easy to unit test. */

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** 1 -> "01". */
export const pad = (n) => String(n).padStart(2, "0");

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** Escape text for safe use in HTML text and double-quoted attributes. */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => HTML_ESCAPES[c]);

/**
 * Escape text, and render "[placeholder]" copy dimmed so unfinished content
 * is easy to spot on the page.
 */
export const txt = (s) => (/^\[/.test(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));

/** The host of a URL, or `fallback` if it cannot be parsed. */
export const hostOf = (href, fallback = "") => {
  try {
    return new URL(href).host;
  } catch {
    return fallback;
  }
};
