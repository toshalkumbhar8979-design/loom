import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Cloudflare Pages serves /docs/ and /changelog/ from directory-style index.html
// files. Copy the built pages into that shape so every URL form works:
//   /docs       ·  /docs/       ·  /docs.html
//   /changelog  ·  /changelog/  ·  /changelog.html
mkdirSync(join("dist", "docs"), { recursive: true });
mkdirSync(join("dist", "changelog"), { recursive: true });
copyFileSync(join("dist", "docs.html"), join("dist", "docs", "index.html"));
copyFileSync(join("dist", "changelog.html"), join("dist", "changelog", "index.html"));
console.log("postbuild: dist/docs/index.html and dist/changelog/index.html written");
