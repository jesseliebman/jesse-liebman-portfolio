/**
 * Cuts the small pictures on the homepage cards out of the full app pictures. Run it by hand with `npm run cards` after
 * an app picture changes, look at the three files, and commit them. The build only copies them.
 * The full pictures are five times the size and mostly out of sight on a card, so only the case studies use them.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const assets = new URL("../src/assets/", import.meta.url);
/** Twice the widest a card gets on most screens, so it stays sharp. */
const WIDTH = 960;
/** x and y are the corner of the 1800x1125 picture to start from, and w is how much of its width shows. Height is half of w. */
const crops = [
  { name: "queryforge", x: 270, y: 345, w: 1260 },
  { name: "productfoundry-ai", x: 70, y: 258, w: 1110 },
  { name: "capability-atlas", x: 85, y: 325, w: 1325 },
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const c of crops) {
  const src = `data:image/jpeg;base64,${readFileSync(new URL(`${c.name}.jpg`, assets)).toString("base64")}`;
  const data = await page.evaluate<string>(`(async () => {
    const img = new Image(); img.src = ${JSON.stringify(src)}; await img.decode();
    const canvas = document.createElement("canvas"); canvas.width = ${WIDTH}; canvas.height = ${WIDTH / 2};
    const g = canvas.getContext("2d"); g.imageSmoothingQuality = "high";
    g.drawImage(img, ${c.x}, ${c.y}, ${c.w}, ${c.w / 2}, 0, 0, ${WIDTH}, ${WIDTH / 2});
    return canvas.toDataURL("image/webp", 0.85);
  })()`);
  const file = Buffer.from(data.split(",")[1]!, "base64");
  writeFileSync(new URL(`card-${c.name}.webp`, assets), file);
  console.log(`card-${c.name}.webp: ${Math.round(file.length / 1000)}KB`);
}
await browser.close();
