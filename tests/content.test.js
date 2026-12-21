/**
 * Content integrity. All copy lives in src/data/, so these tests catch the
 * mistakes that are easy to make when editing it: a typo in a slug, an image
 * that was renamed, a project with no visual, a broken link.
 */
import {
  cases,
  featuredSlugs,
  fuels,
  lab,
  links,
  principles,
  profile,
  projects,
  stats,
  stories,
  timeline,
} from "../src/data/index.js";
import { shotUrl } from "../src/scripts/lib/assets.js";
import { VIZ, VIZ_CAP } from "../src/scripts/pages/project/viz-templates.js";

const isHttps = (href) => {
  try {
    return new URL(href).protocol === "https:";
  } catch {
    return false;
  }
};

describe("projects", () => {
  it("have unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects.map((p) => [p.slug, p]))("%s has everything the pages render", (_slug, p) => {
    for (const field of ["title", "tagline", "kind", "year", "hue"]) {
      expect(p[field], field).toBeTruthy();
    }
    expect(p.tags.length).toBeGreaterThan(0);
    expect(p.beats.length).toBeGreaterThan(0);
    expect(p.links.length).toBeGreaterThan(0);
    p.links.forEach((l) => expect(isHttps(l.href), l.href).toBe(true));
  });

  it("each have a visual template and caption for the film", () => {
    for (const p of projects) {
      expect(VIZ[p.viz], `${p.slug} viz "${p.viz}"`).toBeTypeOf("function");
      expect(VIZ_CAP[p.viz], `${p.slug} caption`).toBeTruthy();
    }
  });

  it("render their visual template without throwing", () => {
    for (const key of Object.keys(VIZ)) expect(VIZ[key]()).toContain("data-b=");
  });

  it("only point at screenshots that exist", () => {
    for (const p of projects.filter((p) => p.img)) {
      expect(shotUrl(p.img), `${p.slug} cover ${p.img}`).toBeTruthy();
    }
  });
});

describe("featured projects", () => {
  it("all exist", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    featuredSlugs.forEach((s) => expect(slugs.has(s), s).toBe(true));
  });
});

describe("case studies", () => {
  it("belong to a real project", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    Object.keys(cases).forEach((s) => expect(slugs.has(s), s).toBe(true));
  });

  it("only point at screenshots that exist", () => {
    for (const [slug, cs] of Object.entries(cases)) {
      for (const shot of cs.shots ?? []) {
        expect(shotUrl(shot.img), `${slug}: ${shot.img}`).toBeTruthy();
        expect(shot.title, `${slug}: ${shot.img} title`).toBeTruthy();
      }
    }
  });

  it("use a decision tag the stylesheet knows", () => {
    const known = ["Built", "Held back", "Learned", "Risk", "Caveat"];
    for (const [slug, cs] of Object.entries(cases)) {
      for (const d of cs.decisions ?? []) expect(known, `${slug}: ${d.tag}`).toContain(d.tag);
    }
  });
});

describe("lab, links and profile", () => {
  it("lab entries link out over https", () => {
    lab.forEach((l) => expect(isHttps(l.href), l.title).toBe(true));
  });

  it("contact links link out over https", () => {
    links.forEach((l) => expect(isHttps(l.href), l.label).toBe(true));
    // the footer reads these by position: LinkedIn first, GitHub second
    expect(links[0].label).toBe("LinkedIn");
    expect(links[1].label).toBe("GitHub");
  });

  it("has a plausible email address", () => {
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});

describe("other sections", () => {
  it("are all populated", () => {
    for (const list of [stats, stories, timeline, principles, fuels]) {
      expect(list.length).toBeGreaterThan(0);
    }
  });
});
