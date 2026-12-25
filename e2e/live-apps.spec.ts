import { expect, test } from "@playwright/test";
import { open } from "./site.ts";

/**
 * Checks the QueryForge card and case study against the app itself, so it needs the network. Run it with LIVE_APPS=1.
 * QUERYFORGE_URL points it at another copy, to check the two together before a release.
 */
const APP = process.env.QUERYFORGE_URL ?? "https://jesseliebman.github.io/queryforge/";
const live = () => test.skip(!process.env.LIVE_APPS, "asks the live app; set LIVE_APPS=1");

test("the QueryForge card asks the app's own question and shows its own numbers", async ({ page }) => {
  live();
  await open(page, "index.html");
  const card = page.locator(".apps .qf");
  const question = await card.locator("h3").innerText();
  const store = (await card.locator(".says").innerText()).replace("'s share", "");
  const [clicks, orders] = await card.locator(".bar b").allInnerTexts();
  await page.goto(APP);
  await expect(page.getByRole("heading", { name: question })).toBeVisible();
  await page.goto(`${APP}#step=report`);
  await expect(page.getByRole("button", { name: `${store}'s share of store clicks: ${clicks}` })).toBeVisible();
  await expect(page.getByRole("button", { name: `${store}'s share of pre-orders: ${orders}` })).toBeVisible();
});

test("the QueryForge case study says what the app says", async ({ page }) => {
  live();
  await open(page, "case-studies/queryforge/index.html");
  const tens = (await page.locator('details[name="try"]').nth(1).locator(".ten p").allTextContents()).map((t) => Number(/(\d+) of 10/.exec(t)![1]));
  const alt = (await page.locator("details.look img").getAttribute("alt"))!;
  await page.goto(`${APP}#step=report`);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Cometcart gets the most clicks. Lanternshop gets the most pre-orders.");
  const share = async (name: string) => Number(/: (\d+)%/.exec((await page.getByRole("button", { name }).getAttribute("aria-label"))!)![1]);
  expect([Math.round(await share("Cometcart's share of store clicks") / 10), Math.round(await share("Cometcart's share of pre-orders") / 10)]).toEqual(tens);
  expect(alt).toContain(`${await share("Cometcart's share of store clicks")}%`);
  expect(alt).toContain(`${await share("Lanternshop's share of pre-orders")}%`);
  // The question it can't answer is refused in the app too.
  await page.goto("about:blank");
  await page.goto(APP);
  await page.getByRole("button", { name: "Which ad sold the most pre-orders?" }).click();
  await expect(page.locator("main")).toContainText("This data can't answer that.");
});

test("the second launch does what the QueryForge case study says it does", async ({ page }) => {
  live();
  await page.goto(`${APP}#launch=pilot&step=report`);
  // Two versions of the same numbers, and the partner's has no ad spend in it. Its dollars are the partner's own costs.
  const versions = page.getByRole("navigation", { name: "Versions" }).getByRole("link");
  await expect(versions).toHaveCount(2);
  await expect(page.locator(".sheet")).toContainText("Out of 100 people who start");
  expect(await page.locator(".sheet").textContent()).not.toMatch(/ad spend|we paid/i);
  await versions.nth(1).click();
  await expect(page.locator(".sheet")).toContainText(/ad spend/i);
  await page.goto(`${APP}#step=report`);
  await expect(page.getByRole("button", { name: "Download the build brief" })).toBeVisible();
  await page.goto("about:blank");
  await page.goto(`${APP}#launch=pilot`);
  await expect(page.locator("main")).toContainText("One is wrong.");
  await expect(page.locator("main")).toContainText("PDF");
});
