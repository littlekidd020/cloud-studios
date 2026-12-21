import { existsSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Mirror Apache .htaccess slash-free directory index resolution in `vite preview` so prerendered subroutes serve their own HTML.
function slashFreePreviewPlugin() {
  return {
    name: "slash-free-preview",
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        if (req.url && (req.method === "GET" || req.method === "HEAD")) {
          const [pathname, query] = req.url.split("?");
          if (pathname.length > 1 && !pathname.endsWith("/") && !path.posix.extname(pathname)) {
            const candidate = path.join(outDir, pathname.slice(1), "index.html");
            if (existsSync(candidate)) {
              req.url = `${pathname}/index.html${query ? `?${query}` : ""}`;
            }
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react(), slashFreePreviewPlugin()],
});
