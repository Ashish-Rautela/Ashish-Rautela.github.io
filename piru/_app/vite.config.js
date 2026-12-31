import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createReadStream, existsSync, readFileSync, rmSync, statSync } from "node:fs";
import { extname, resolve } from "node:path";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const base = pkg.homepage ? new URL(pkg.homepage).pathname.replace(/\/?$/, "/") : "/";

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".mp4": "audio/mp4",
  ".ico": "image/x-icon",
  ".json": "application/json",
};

// ponytail: build straight into ../ (piru/) and serve ../images, ../2026_images & ../audio in dev without duplicating assets.
export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: "piru-parent-assets",
      configureServer(server) {
        server.middlewares.use(base, (req, res, next) => {
          const raw = (req.url || "").split("?")[0];
          const rel = decodeURIComponent(raw).replace(/^\/+/, "");
          if (!/^(images|2026_images|audio)\/|^favicon\.ico$|^logo\d+\.png$|^manifest\.json$/.test(rel)) {
            return next();
          }
          const file = resolve(__dirname, "..", rel);
          if (!existsSync(file) || statSync(file).isDirectory()) return next();
          const mime = MIME[extname(file).toLowerCase()];
          if (mime) res.setHeader("Content-Type", mime);
          createReadStream(file).pipe(res);
        });
      },
      buildStart() {
        if (command === "build") {
          const assetsDir = resolve(__dirname, "../assets");
          if (existsSync(assetsDir)) rmSync(assetsDir, { recursive: true, force: true });
        }
      },
    },
  ],
  base,
  publicDir: false,
  build: {
    outDir: "..",
    emptyOutDir: false,
  },
}));
