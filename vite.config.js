import { defineConfig } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;

const APP_DIRS = ["customer", "merchant", "driver"];

function copyDir(src, dest, { excludeZip = true } = {}) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    if (excludeZip && entry.name.endsWith(".zip")) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(from, to, { excludeZip });
    } else {
      fs.copyFileSync(from, to);
    }
  }
}

function copyStaticAssets() {
  return {
    name: "speedygo-copy-static",
    closeBundle() {
      const dist = path.join(ROOT, "dist");
      fs.mkdirSync(dist, { recursive: true });

      // Portal entry redirect at site root
      fs.writeFileSync(
        path.join(dist, "index.html"),
        `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0; url=/review/" />
  <title>SpeedyGo — UI/UX Review</title>
  <script>location.replace('/review/');</script>
</head>
<body>
  <p><a href="/review/">Continue to SpeedyGo UI/UX Review</a></p>
</body>
</html>
`,
        "utf8"
      );

      fs.copyFileSync(
        path.join(ROOT, "config.js"),
        path.join(dist, "config.js")
      );

      const reviewDist = path.join(dist, "review");
      fs.mkdirSync(reviewDist, { recursive: true });
      for (const file of [
        "screens.generated.js",
        "screen-order.generated.js",
      ]) {
        const src = path.join(ROOT, "review", file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(reviewDist, file));
        }
      }

      for (const app of APP_DIRS) {
        copyDir(path.join(ROOT, app), path.join(dist, app));
      }
    },
  };
}

export default defineConfig({
  root: ROOT,
  publicDir: false,
  server: {
    port: 5173,
    open: "/review/",
    fs: {
      allow: [ROOT],
    },
  },
  preview: {
    port: 4173,
    open: "/review/",
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: path.resolve(ROOT, "review/index.html"),
        review: path.resolve(ROOT, "review/review.html"),
      },
    },
  },
  plugins: [copyStaticAssets()],
});
