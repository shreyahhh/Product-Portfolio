import { resolve } from "node:path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";
import { cleanUrls } from "./config/clean-urls.js";
import { pages } from "./config/pages.js";

const root = resolve(import.meta.dirname, "src");

export default defineConfig({
  root,
  publicDir: resolve(import.meta.dirname, "public"),
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    // one HTML entry per page; see config/pages.js
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.page, resolve(root, p.file)])),
    },
  },
  plugins: [
    cleanUrls(pages),
    handlebars({
      partialDirectory: resolve(root, "partials"),
      // per-page values for the shared <head>: title and description
      context: (pagePath) => pages.find((p) => `/${p.file}` === pagePath) ?? {},
    }),
  ],
});
