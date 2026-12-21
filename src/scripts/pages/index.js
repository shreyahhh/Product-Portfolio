/**
 * Page registry, keyed by `<body data-page="...">`. Each page's code is loaded
 * on demand, so a visitor only downloads the script for the page they open.
 * Every page module exports `init()`.
 */
export const pages = {
  home: () => import("./home.js"),
  work: () => import("./work.js"),
  project: () => import("./project/index.js"),
  journey: () => import("./journey.js"),
  about: () => import("./about.js"),
  lab: () => import("./lab.js"),
  contact: () => import("./contact.js"),
};
