import { expect, test } from "@playwright/test";
import { open } from "./site.ts";

/** Asks the published QueryForge the card's own question, so it needs the network. Run it with LIVE_APPS=1. */
test("typing the QueryForge card's question into the live app gives the result on the card", async ({ page }) => {
  test.skip(!process.env.LIVE_APPS, "asks the live app; set LIVE_APPS=1");
  await open(page, "index.html");
  const card = page.locator(".apps .qf");
  const question = await card.locator("h3").innerText(), meaning = await card.locator(".says").innerText();
  const shown = await card.locator(".bar").evaluateAll((bars) => bars.map((b) => [b.querySelector("span")!.textContent!, b.querySelector("b")!.textContent!]));
  expect(shown.length).toBeGreaterThan(1);

  await page.goto((await card.getByRole("link", { name: "Open QueryForge" }).getAttribute("href"))!);
  await page.getByText("Ask your own question", { exact: true }).click();
  await page.getByLabel("Ask a question about the data").fill(question);
  await page.keyboard.press("Enter");
  await page.locator("#clarify").getByRole("button", { name: meaning }).click();
  const rows = page.locator("#answer .pp-row");
  await expect(rows).toHaveCount(shown.length);
  for (const [i, [channel, share]] of shown.entries()) {
    await expect(rows.nth(i)).toContainText(channel!);
    await expect(rows.nth(i)).toContainText(share!);
  }
});
