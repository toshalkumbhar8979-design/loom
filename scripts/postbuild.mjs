import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Cloudflare Pages serves /docs/ and /beta/ from directory-style index.html
// files. Copy the built pages into that shape so every URL form works:
//   /docs  ·  /docs/  ·  /docs.html
//   /beta  ·  /beta/  ·  /beta.html
mkdirSync(join("dist", "docs"), { recursive: true });
mkdirSync(join("dist", "beta"), { recursive: true });
copyFileSync(join("dist", "docs.html"), join("dist", "docs", "index.html"));
copyFileSync(join("dist", "beta.html"), join("dist", "beta", "index.html"));
console.log("postbuild: dist/docs/index.html and dist/beta/index.html written");
