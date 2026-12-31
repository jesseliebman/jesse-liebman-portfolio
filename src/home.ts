import { readdirSync, readFileSync } from "node:fs";

/**
 * The homepage, the career and speaking pages and the work stories are written by hand in src/home, because their layout is their own.
 * They replace the generated homepage in the build.
 */
const at = (f: string) => new URL(`./home/${f}`, import.meta.url);

export function homePages(): Map<string, string> {
  const pages = new Map([["index.html", readFileSync(at("index.html"), "utf8")]]);
  pages.set("career/index.html", readFileSync(at("career.html"), "utf8"));
  pages.set("speaking/index.html", readFileSync(at("speaking.html"), "utf8"));
  for (const f of readdirSync(at("stories/"))) pages.set(`stories/${f.replace(/\.html$/, "")}/index.html`, readFileSync(at(`stories/${f}`), "utf8"));
  return pages;
}
