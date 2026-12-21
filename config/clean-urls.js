import { matchPage } from "./routes.js";

/**
 * Vite plugin: serve /work as work.html and /work/<slug> as project.html in
 * `vite` and `vite preview`, so the address bar never shows ".html" in
 * development either. Production does the same through vercel.json.
 */
export function cleanUrls(pages) {
  const rewrite = (req, _res, next) => {
    if (req.method === "GET" || req.method === "HEAD") {
      const { pathname, search } = new URL(req.url, "http://localhost");
      const page = matchPage(pathname, pages);
      if (page) req.url = `/${page.file}${search}`;
    }
    next();
  };

  return {
    name: "clean-urls",
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
}
