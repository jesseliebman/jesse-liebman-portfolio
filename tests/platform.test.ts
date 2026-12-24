import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { address, SITE_URL, sitemap } from "../scripts/sitemap.ts";
import { site } from "../src/content.ts";
import { homePages } from "../src/home.ts";
import { buildPages } from "../src/render.ts";

const pages = new Map([...buildPages(site), ...homePages()]);
const file = (path: string) => new URL(`../${path}`, import.meta.url);
const read = (path: string) => readFileSync(file(path), "utf8");

describe("sitemap", () => {
  it("lists every page once, at its public address", () => {
    const listed = [...sitemap(pages.keys()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]!);
    expect(new Set(listed).size).toBe(pages.size);
    expect([...listed].sort()).toEqual([...pages.keys()].map(address).sort());
  });
  it("uses the addresses people already have", () => {
    expect(address("index.html")).toBe("https://jesseliebman.github.io/jesse-liebman-portfolio/");
    expect(address("case-studies/queryforge/index.html")).toBe("https://jesseliebman.github.io/jesse-liebman-portfolio/case-studies/queryforge/");
  });
});

describe("share pictures and icon", () => {
  it.each(["home", ...site.caseStudies.map((c) => c.slug)])("share-%s.png is a 1200x630 PNG under 300KB", (name) => {
    const png = readFileSync(file(`src/assets/share-${name}.png`));
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(png.length).toBeLessThan(300_000);
  });
  it("the icon is a yellow square on ink", () => {
    const svg = read("src/assets/icon.svg");
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="[^"]+">/);
    expect([...svg.matchAll(/fill="([^"]+)"/g)].map((m) => m[1])).toEqual(["#141311", "#ffcf1a"]);
  });
});

/** What is wrong with a page's share tags, canonical link and icon. A page with none of them has nothing to get wrong. */
function headProblems(path: string, html: string): string[] {
  const head = html.slice(0, html.indexOf("</head>"));
  const tags = [...head.matchAll(/<(?:meta|link)\s[^>]*>/g)].map((m) => Object.fromEntries([...m[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map((a) => [a[1]!, a[2]!])));
  const meta = (name: string) => tags.find((t) => (t.property ?? t.name) === name)?.content;
  const link = (rel: string) => tags.find((t) => t.rel === rel)?.href;
  if (!tags.some((t) => /^(og|twitter):/.test(t.property ?? t.name ?? "") || /^(canonical|icon)$/.test(t.rel ?? ""))) return [];

  const problems: string[] = [];
  const need = (ok: boolean, what: string) => { if (!ok) problems.push(what); };
  for (const t of ["og:title", "og:description", "og:type", "og:image:alt"]) need(!!meta(t), t);
  need(meta("og:url") === address(path), "og:url");
  need(link("canonical") === address(path), "canonical");
  need(meta("twitter:card") === "summary_large_image", "twitter:card");
  const image = meta("og:image") ?? "";
  need(/^share-[\w-]+\.png$/.test(image.replace(`${SITE_URL}assets/`, "")) && existsSync(file(image.replace(`${SITE_URL}assets/`, "src/assets/"))), "og:image");
  need(!!link("icon")?.endsWith("assets/icon.svg"), "icon");
  return problems;
}

describe("head tags", () => {
  it.each([...pages])("%s: if it has any share tags, it has all of them and they are right", (path, html) => {
    expect(headProblems(path, html)).toEqual([]);
  });

  // Pages may not have the tags yet, so this proves the check above can fail.
  const good = `<head><meta property="og:title" content="T"><meta property="og:description" content="D"><meta property="og:type" content="website">
<meta property="og:url" content="${SITE_URL}"><meta property="og:image" content="${SITE_URL}assets/share-home.png"><meta property="og:image:alt" content="A">
<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${SITE_URL}"><link rel="icon" href="assets/icon.svg" type="image/svg+xml"></head>`;
  it("the check accepts a full set", () => expect(headProblems("index.html", good)).toEqual([]));
  it.each([
    ["og:title", /<meta property="og:title"[^>]*>/, ""],
    ["og:image:alt", 'content="A"', 'content=""'],
    ["og:image", `${SITE_URL}assets/share-home.png`, "assets/share-home.png"],
    ["og:image", "share-home.png", "share-missing.png"],
    ["og:url", `property="og:url" content="${SITE_URL}`, `property="og:url" content="${SITE_URL}wrong/`],
    ["canonical", /<link rel="canonical"[^>]*>/, ""],
    ["twitter:card", "summary_large_image", "summary"],
    ["icon", /<link rel="icon"[^>]*>/, ""],
  ])("the check catches a wrong %s", (problem, from, to) => expect(headProblems("index.html", good.replace(from, to))).toEqual([problem]));
});

describe("release", () => {
  const steps = (workflow: string) => [...read(`.github/workflows/${workflow}`).matchAll(/^\s+(?:- )?(?:run|uses): (.+)$/gm)].map((m) => m[1]!);
  const checks = ["npm ci", "npm run typecheck", "npm test", "npm run build", "npm run e2e -- --trace off"];

  it("runs every check, in order, in CI", () => {
    expect(steps("ci.yml").filter((s) => checks.includes(s))).toEqual(checks);
  });
  it("runs the same checks before it uploads anything, and builds only once", () => {
    const all = steps("deploy.yml");
    const upload = all.findIndex((s) => s.startsWith("actions/upload-pages-artifact"));
    expect(upload).toBeGreaterThan(0);
    expect(all.slice(0, upload).filter((s) => checks.includes(s))).toEqual(checks);
    expect(all.slice(upload).filter((s) => s.startsWith("npm"))).toEqual([]);
    expect(read(".github/workflows/deploy.yml")).not.toMatch(/continue-on-error|if: always/);
    expect(read(".github/workflows/deploy.yml")).toContain("needs: check");
  });
  it("can still be started by hand", () => {
    expect(read(".github/workflows/deploy.yml")).toContain("workflow_dispatch:");
  });
});
