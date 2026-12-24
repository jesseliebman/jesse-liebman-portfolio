/**
 * Draws the pictures that show up when somebody shares a link. Run it by hand with `npm run share` after a headline
 * changes, look at the four files, and commit them. The build only copies them.
 * Type and color only: a screenshot would be out of date as soon as an app changed.
 */
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { site } from "../src/content.ts";
import { homePages } from "../src/home.ts";
import { esc } from "../src/render.ts";

const assets = new URL("../src/assets/", import.meta.url);
const font = readFileSync(new URL("archivo.woff2", assets)).toString("base64");
const homeHeadline = /<h1[^>]*>(.*?)<\/h1>/s.exec(homePages().get("index.html")!)![1]!;

interface Card { file: string; color: string; name: string; headline: string; foot: string }
const cards: Card[] = [
  { file: "share-home.png", color: "#141311", name: "Jesse Liebman", headline: homeHeadline, foot: "Senior Technical Product Manager" },
  ...site.caseStudies.map((cs) => ({
    file: `share-${cs.slug}.png`,
    color: site.projects.find((p) => p.slug === cs.slug)!.accent,
    // The slug keeps "-ai" so addresses don't change. The product's name is ProductFoundry.
    name: cs.title.replace(/ AI$/, ""),
    headline: esc(cs.headline),
    foot: "A case study by Jesse Liebman. The company is made up.",
  })),
];

const html = (c: Card) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; padding: 64px 72px; background: ${c.color}; color: #fff; font: 600 32px/1.3 Archivo; display: flex; flex-direction: column; justify-content: space-between; }
.name { font-weight: 850; font-stretch: 88%; font-size: 44px; } .name::before { content: ""; display: inline-block; width: .6em; height: .6em; margin-right: .4em; background: #ffcf1a; }
h1 { font-weight: 850; font-stretch: 88%; font-size: 96px; line-height: 1.04; letter-spacing: -.02em; text-wrap: balance; } h1 span { display: block; }
</style><p class="name">${esc(c.name)}</p><h1>${c.headline}</h1><p>${esc(c.foot)}</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await page.setContent(html(c));
  await page.evaluate("document.fonts.ready");
  // A longer headline gets smaller type instead of running off the picture.
  await page.evaluate(`(() => { const h = document.querySelector("h1"); let s = 96; while (h.offsetHeight > 330 && s > 40) h.style.fontSize = (s -= 2) + "px"; })()`);
  const path = fileURLToPath(new URL(c.file, assets));
  await page.screenshot({ path });
  console.log(`${c.file}: ${Math.round(statSync(path).size / 1000)}KB`);
}
await browser.close();
