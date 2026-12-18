import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * The site is three flat HTML files (index.html · docs.html · changelog.html).
 * Production exposes them on pretty URLs through public/_redirects plus the
 * dist/<page>/index.html copies written by scripts/postbuild.mjs:
 *
 *   /launch                       -> index.html
 *   /docs · /docs/ · /docs/x      -> docs.html
 *   /changelog · /changelog/      -> changelog.html
 */
function staticPageRoutes(): Plugin {
  const rewrite = (url?: string) => {
    const [path, query] = (url ?? "/").split("?");
    const search = query ? `?${query}` : "";
    const isFile = /\.[a-z0-9]+$/i.test(path);

    if (path === "/launch" || path === "/launch/") {
      return `/index.html${search}`;
    }
    if (
      path === "/docs" ||
      path === "/docs/" ||
      path === "/docs/index.html" ||
      (path.startsWith("/docs/") && !isFile)
    ) {
      return `/docs.html${search}`;
    }
    if (
      path === "/changelog" ||
      path === "/changelog/" ||
      path === "/changelog/index.html"
    ) {
      return `/changelog.html${search}`;
    }
    return url;
  };

  const middleware =
    () => (req: IncomingMessage, _res: ServerResponse, next: () => void) => {
      req.url = rewrite(req.url);
      next();
    };

  return {
    name: "static-page-routes",
    configureServer(server) {
      server.middlewares.use(middleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware());
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPageRoutes()],
  appType: "spa",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        docs: "docs.html",
        changelog: "changelog.html",
      },
    },
  },
});
