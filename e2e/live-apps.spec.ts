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

test("the live app gives the same three results as the QueryForge case study, and the same caution", async ({ page }) => {
  test.skip(!process.env.LIVE_APPS, "asks the live app; set LIVE_APPS=1");
  await open(page, "index.html");
  const question = await page.locator(".apps .qf h3").innerText();
  await open(page, "case-studies/queryforge/index.html");
  const app = (await page.getByRole("link", { name: "Open QueryForge" }).getAttribute("href"))!;
  const claims = await page.locator('details[name="try"]').evaluateAll((all) => all.map((d) => ({
    meaning: d.querySelector("summary")!.textContent!,
    tens: [...d.querySelectorAll(".ten p")].map((p) => Number(/(\d+) of 10/.exec(p.textContent!)![1])),
  })));
  expect(claims).toHaveLength(3);
  for (const { meaning, tens } of claims) {
    await page.goto(app);
    await page.getByText("Ask your own question", { exact: true }).click();
    await page.getByLabel("Ask a question about the data").fill(question);
    await page.keyboard.press("Enter");
    await page.locator("#clarify").getByRole("button", { name: meaning }).click();
    await expect(page.locator("#answer")).toContainText(meaning);
    // The full table has every channel. The first screen names only the top one and one other.
    await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
    const share = async (channel: string) => Number(/([\d.]+)%/.exec(await page.getByRole("row", { name: new RegExp(`^${channel}`) }).first().innerText())![1]);
    expect([Math.round(await share("TV Show") / 10), Math.round(await share("Social Ads") / 10)], meaning).toEqual(tens);
    if (meaning.startsWith("Still paying")) await expect(page.locator("main")).toContainText("Season Pass players pay up front");
  }
  // The catch goes on to the third result, which the app shows one press after the reversal.
  await open(page, "case-studies/queryforge/index.html");
  const said = /(\d+)% to (\d+)%/.exec((await page.locator('details[name="try"]').last().textContent())!)!;
  await page.goto(`${app}#q=${encodeURIComponent("Who is paying at day 90, by channel?")}`);
  await page.getByRole("button", { name: "Take out the prepaid passes" }).click();
  const free = async (channel: string) => /(\d+)%/.exec(await page.locator("#passfree tr", { hasText: channel }).locator("td").last().innerText())![1];
  expect([await free("TV Show"), await free("Social Ads")]).toEqual([said[1], said[2]]);
});
