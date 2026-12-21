/**
 * The site's public URLs. Pages link to each other through these, never
 * through file names, so the address bar shows /work and not /work.html.
 * Keep in step with `path` in config/pages.js (a test checks it).
 */
export const paths = {
  home: "/",
  work: "/work",
  journey: "/journey",
  about: "/about",
  lab: "/lab",
  contact: "/contact",
};

/** URL of a project's case study. */
export const projectPath = (slug) => `${paths.work}/${slug}`;

/**
 * The project slug a URL points at: the last path segment of /work/<slug>
 * (ignoring a trailing ".html"), or the old `?p=<slug>` form, or null.
 */
export const projectSlug = (pathname, search = "") => {
  const last = pathname
    .split("/")
    .filter(Boolean)
    .pop()
    ?.replace(/\.html$/, "");
  return last && last !== "work" && last !== "project"
    ? last
    : new URLSearchParams(search).get("p");
};
