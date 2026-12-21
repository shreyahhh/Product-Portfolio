/** Clean URLs: the address bar never shows ".html". */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pages } from "../config/pages.js";
import { matchPage, normalise } from "../config/routes.js";
import { paths, projectPath, projectSlug } from "../src/scripts/lib/paths.js";

const root = resolve(import.meta.dirname, "..");
const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));

describe("normalise", () => {
  it("ignores trailing slashes and .html", () => {
    expect(normalise("/work/")).toBe("/work");
    expect(normalise("/work.html")).toBe("/work");
    expect(normalise("/")).toBe("/");
  });
});

describe("matchPage", () => {
  const file = (pathname) => matchPage(pathname, pages)?.file;

  it("maps clean URLs to their HTML file", () => {
    expect(file("/")).toBe("index.html");
    expect(file("/work")).toBe("work.html");
    expect(file("/journey")).toBe("journey.html");
    expect(file("/contact/")).toBe("contact.html");
  });

  it("serves every project from the one case-study template", () => {
    expect(file("/work/emote")).toBe("project.html");
    expect(file("/work/websites-co-in")).toBe("project.html");
  });

  it("still understands old .html links", () => {
    expect(file("/work.html")).toBe("work.html");
    expect(file("/project.html")).toBeUndefined();
  });

  it("does not swallow assets or unknown paths", () => {
    expect(file("/assets/authpilot-abc123.jpg")).toBeUndefined();
    expect(file("/scripts/main.js")).toBeUndefined();
    expect(file("/work/a/b")).toBeUndefined();
    expect(file("/nope")).toBeUndefined();
  });
});

describe("paths", () => {
  it("match the public paths in config/pages.js", () => {
    const configured = new Set(pages.map((p) => p.path));
    for (const p of Object.values(paths)) expect(configured.has(p), p).toBe(true);
    expect(configured.has(`${paths.work}/:slug`)).toBe(true);
  });

  it("never contain .html", () => {
    for (const p of [...Object.values(paths), projectPath("x")]) expect(p).not.toMatch(/\.html/);
  });

  it("build and read back a project URL", () => {
    expect(projectPath("emote")).toBe("/work/emote");
    expect(projectSlug("/work/emote")).toBe("emote");
    expect(projectSlug("/work/emote/")).toBe("emote");
    expect(projectSlug("/work/emote.html")).toBe("emote");
  });

  it("still read the old ?p= links", () => {
    expect(projectSlug("/project", "?p=zoning")).toBe("zoning");
    expect(projectSlug("/project.html", "?p=zoning")).toBe("zoning");
    expect(projectSlug("/work", "")).toBeNull();
  });
});

describe("vercel.json", () => {
  it("serves extensionless URLs", () => {
    expect(vercel.cleanUrls).toBe(true);
    expect(vercel.trailingSlash).toBe(false);
  });

  it("rewrites each dynamic route to its template", () => {
    const dynamic = pages.filter((p) => p.path.includes(":"));
    expect(dynamic.length).toBeGreaterThan(0);
    for (const p of dynamic) {
      // with cleanUrls, Vercel wants destinations without the extension
      const rewrite = vercel.rewrites.find((r) => r.source === p.path);
      expect(rewrite?.destination, p.path).toBe("/" + p.file.replace(/\.html$/, ""));
    }
  });
});
