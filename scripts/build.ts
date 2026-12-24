import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/content.ts";
import { homePages } from "../src/home.ts";
import { buildPages } from "../src/render.ts";
import { sitemap } from "./sitemap.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "assets"), { recursive: true });
cpSync(join(root, "src", "style.css"), join(dist, "assets", "style.css"));
cpSync(join(root, "src", "assets"), join(dist, "assets"), { recursive: true });

for (const f of ["home.css", "home.js"]) cpSync(join(root, "src", "home", f), join(dist, "assets", f));

const pages = new Map([...buildPages(site), ...homePages()]);
for (const [path, html] of pages) {
  const out = join(dist, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}
writeFileSync(join(dist, "sitemap.xml"), sitemap(pages.keys()));
// GitHub Pages: skip Jekyll processing.
writeFileSync(join(dist, ".nojekyll"), "");
console.log(`Built ${pages.size} pages to dist/`);
