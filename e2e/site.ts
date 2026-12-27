import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
if (!existsSync(dist)) throw new Error("There is no dist/ to test. Run `npm run build` first.");

/** Every page the build made, so a new page is tested without anybody adding it to a list. */
export const pages = readdirSync(dist, { recursive: true, encoding: "utf8" })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith(".html"))
  .sort();

export const caseStudies = pages.filter((p) => p.startsWith("case-studies/"));

export async function open(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

/** Runs a check on a page as it opens, then again in each state a visitor can put it in. */
export async function inEveryState(page: Page, check: (state: string) => Promise<void>): Promise<void> {
  await check("as it opens");

  const fix = page.locator("#fix");
  if (await fix.count()) {
    await fix.click();
    await check("report card pressed");
  }

  // Only a phone shows these buttons.
  const unfolds = page.locator(".unfold:visible");
  for (const button of await unfolds.all()) await button.click();
  if (await unfolds.count()) await check("phone folds opened");

  if (!(await page.locator("details").count())) return;
  // Folds first. The "try it" choices share a name, so only one of those is open at a time.
  await page.evaluate(() => { for (const d of document.querySelectorAll("details")) if (d.name !== "try") d.open = true; });
  const choices = page.locator('details[name="try"]');
  for (let i = 0; i < (await choices.count()); i++) {
    await choices.nth(i).evaluate((d: HTMLDetailsElement) => { d.open = true; });
    await check(`everything unfolded, choice ${i + 1}`);
  }
}
