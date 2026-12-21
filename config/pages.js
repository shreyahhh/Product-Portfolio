/**
 * Every HTML page of the site. This one list feeds the Vite build inputs, the
 * per-page <head> metadata (src/partials/head.html) and the tests.
 *
 * - file:   path under src/
 * - page:   value of <body data-page>, which picks the script in src/scripts/pages/
 * - path:   the public, extensionless URL. ":slug" matches any single segment.
 *           Keep in step with src/scripts/lib/paths.js and vercel.json (tests check both).
 */
export const pages = [
  {
    file: "index.html",
    page: "home",
    path: "/",
    title: "Shreya | Product Manager",
    description: "Shreya's product management portfolio. AI products, 0 to 1, growth.",
  },
  {
    file: "work.html",
    page: "work",
    path: "/work",
    title: "Work | Shreya",
    description:
      "Selected product work: AuthPilot, Websites.co.in, EcoSync, a Bangkok zoning tool and Emote.",
  },
  {
    file: "project.html",
    page: "project",
    path: "/work/:slug",
    title: "Project | Shreya",
    description: "A product case study by Shreya.",
  },
  {
    file: "journey.html",
    page: "journey",
    path: "/journey",
    title: "Journey | Shreya",
    description: "The research, hackathons and product assignments that shaped how Shreya works.",
  },
  {
    file: "about.html",
    page: "about",
    path: "/about",
    title: "About | Shreya",
    description:
      "About Shreya: how she thinks about product, what she is building and what fuels her.",
  },
  {
    file: "lab.html",
    page: "lab",
    path: "/lab",
    title: "Lab | Shreya",
    description: "Smaller builds, proposals and hackathon runs by Shreya.",
  },
  {
    file: "contact.html",
    page: "contact",
    path: "/contact",
    title: "Contact | Shreya",
    description: "Get in touch with Shreya about product management roles.",
  },
];
