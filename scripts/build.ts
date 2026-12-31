import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

for (const f of ["home.css", "home.js", "tour.js", "unfold.js", "clip.js"]) cpSync(join(root, "src", "home", f), join(dist, "assets", f));

/**
 * GitHub Pages lets a browser keep a file for ten minutes, so somebody who comes back right after a release could get a
 * new page with the old styles. A stamp made from the contents gives a changed file a new address.
 * The font is left alone: its address has to match the one in the stylesheet, and it changes name if it ever changes.
 */
const stamp = (html: string) => html.replace(/((?:href|src)="(?:\.\.\/)*assets\/)([\w-]+\.(?:css|js|jpg|svg))"/g, (_, before: string, file: string) =>
  `${before}${file}?v=${createHash("sha256").update(readFileSync(join(dist, "assets", file))).digest("hex").slice(0, 10)}"`);

const pages = new Map([...buildPages(site), ...homePages()]);
for (const [path, html] of pages) {
  const out = join(dist, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, stamp(html));
}
writeFileSync(join(dist, "sitemap.xml"), sitemap(pages.keys()));
// GitHub Pages: skip Jekyll processing.
writeFileSync(join(dist, ".nojekyll"), "");
console.log(`Built ${pages.size} pages to dist/`);
