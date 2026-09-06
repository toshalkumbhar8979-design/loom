import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function spaDocsFallback() {
  const rewrite = (url?: string) => {
    const path = url?.split("?")[0] ?? "";
    if (
      path === "/docs" ||
      path === "/beta" ||
      path === "/launch" ||
      (path.startsWith("/docs/") && !path.endsWith(".html"))
    ) {
      return "/docs.html";
    }
    return url;
  };

  return {
    name: "spa-docs-fallback",
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, _res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url);
        next();
      });
    },
    configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, _res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url);
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), spaDocsFallback()],
  appType: "spa",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        docs: "docs.html",
        beta: "beta.html",
      },
    },
  },
});
