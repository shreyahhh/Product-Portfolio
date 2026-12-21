/** Every page in config/pages.js is wired up consistently. */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pages } from "../config/pages.js";
import { pages as scriptPages } from "../src/scripts/pages/index.js";

const src = (file) => resolve(import.meta.dirname, "../src", file);

describe("pages", () => {
  it("have unique files and page names", () => {
    expect(new Set(pages.map((p) => p.file)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.page)).size).toBe(pages.length);
  });

  it.each(pages.map((p) => [p.file, p]))("%s exists and matches its config", (_file, p) => {
    expect(existsSync(src(p.file))).toBe(true);
    const html = readFileSync(src(p.file), "utf8");
    expect(html).toContain(`<body data-page="${p.page}">`);
    expect(html).toContain("{{> head }}");
    expect(html).toContain('src="/scripts/main.js"');
    expect(p.title).toBeTruthy();
    expect(p.description).toBeTruthy();
  });

  it("each have a script module registered", () => {
    pages.forEach((p) => expect(scriptPages[p.page], p.page).toBeTypeOf("function"));
    expect(Object.keys(scriptPages).sort()).toEqual(pages.map((p) => p.page).sort());
  });

  it("only the home page plays the intro", () => {
    expect(pages.filter((p) => p.intro).map((p) => p.page)).toEqual(["home"]);
  });
});
