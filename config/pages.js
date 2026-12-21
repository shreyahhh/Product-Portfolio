/**
 * Every HTML page of the site. This one list feeds the Vite build inputs, the
 * per-page <head> metadata (src/partials/head.html) and the tests.
 *
 * - file:   path under src/
 * - page:   value of <body data-page>, which picks the script in src/scripts/pages/
 * - intro:  true when the page plays the one-time intro (home only)
 */
export const pages = [
  {
    file: "index.html",
    page: "home",
    intro: true,
    title: "Shreya | Product Manager",
    description: "Shreya's product management portfolio. AI products, 0 to 1, growth.",
  },
  {
    file: "work.html",
    page: "work",
    title: "Work | Shreya",
    description:
      "Selected product work: AuthPilot, Websites.co.in, EcoSync, a Bangkok zoning tool and Emote.",
  },
  {
    file: "project.html",
    page: "project",
    title: "Project | Shreya",
    description: "A product case study by Shreya.",
  },
  {
    file: "journey.html",
    page: "journey",
    title: "Journey | Shreya",
    description: "The research, hackathons and product assignments that shaped how Shreya works.",
  },
  {
    file: "about.html",
    page: "about",
    title: "About | Shreya",
    description:
      "About Shreya: how she thinks about product, what she is building and what fuels her.",
  },
  {
    file: "lab.html",
    page: "lab",
    title: "Lab | Shreya",
    description: "Smaller builds, proposals and hackathon runs by Shreya.",
  },
  {
    file: "contact.html",
    page: "contact",
    title: "Contact | Shreya",
    description: "Get in touch with Shreya about product management roles.",
  },
];
