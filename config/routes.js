/**
 * Maps public, extensionless URLs (/work, /work/emote) to the HTML file that
 * serves them. Used by the dev and preview servers (see clean-urls.js); on
 * Vercel the same mapping is done by `cleanUrls` and `rewrites` in vercel.json.
 */

/** "/work/:slug" -> /^\/work\/[^/]+$/ */
const toRegex = (pattern) =>
  new RegExp("^" + pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/:\w+/g, "[^/]+") + "$");

/** Drop a trailing slash and a trailing ".html", so "/work/" and "/work.html" both mean "/work". */
export const normalise = (pathname) => pathname.replace(/\/+$/, "").replace(/\.html$/, "") || "/";

/** The page whose `path` matches `pathname`, or undefined. */
export const matchPage = (pathname, pages) => {
  const path = normalise(pathname);
  return pages.find((p) => toRegex(p.path).test(path));
};
