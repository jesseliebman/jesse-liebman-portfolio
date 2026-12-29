import { expect, test, type Page } from "@playwright/test";
import { open } from "./site.ts";

/**
 * Checks the cards and case studies against the apps themselves, so it needs the network. Run it with LIVE_APPS=1.
 * QUERYFORGE_URL points it at another copy, to check the two together before a release.
 */
const APP = process.env.QUERYFORGE_URL ?? "https://jesseliebman.github.io/queryforge/";
const live = () => test.skip(!process.env.LIVE_APPS, "asks the live app; set LIVE_APPS=1");

test("the QueryForge card says what the app opens on and shows its own numbers", async ({ page }) => {
  live();
  await open(page, "index.html");
  const card = page.locator(".apps .qf");
  const said = await card.locator("caption").innerText();
  const stores = await card.locator("tbody tr").evaluateAll((all) => all.map((tr) => [...tr.children].map((c) => c.textContent!)));
  expect(stores).toHaveLength(2);
  await page.goto(APP);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(`${said}.`);
  await page.goto(`${APP}#step=report`);
  for (const [store, clicks, orders] of stores) {
    await expect(page.getByRole("button", { name: `${store}'s share of store clicks: ${clicks}` })).toBeVisible();
    await expect(page.getByRole("button", { name: `${store}'s share of pre-orders: ${orders}` })).toBeVisible();
  }
});

test("the QueryForge case study says what the app says", async ({ page }) => {
  live();
  await open(page, "case-studies/queryforge/index.html");
  const tens = (await page.locator('details[name="try"]').nth(1).locator(".ten p").allTextContents()).map((t) => Number(/(\d+) of 10/.exec(t)![1]));
  const alt = (await page.locator("details.look img").getAttribute("alt"))!;
  await page.goto(`${APP}#step=report`);
  await expect(page.locator("main")).toContainText("Cometcart gets the most clicks. Lanternshop gets the most pre-orders.");
  const share = async (name: string) => Number(/: (\d+)%/.exec((await page.getByRole("button", { name }).getAttribute("aria-label"))!)![1]);
  expect([Math.round(await share("Cometcart's share of store clicks") / 10), Math.round(await share("Cometcart's share of pre-orders") / 10)]).toEqual(tens);
  expect(alt).toContain(`${await share("Cometcart's share of store clicks")}%`);
  expect(alt).toContain(`${await share("Lanternshop's share of pre-orders")}%`);
  // The question it can't answer is refused in the app too.
  await page.goto("about:blank");
  await page.goto(`${APP}#step=connect`);
  await expect(page.locator(".kinds .none")).toContainText(/Can't be connected\s*Which ad sold the most pre-orders\?/);
});

test("the second launch does what the QueryForge case study says it does", async ({ page }) => {
  live();
  await page.goto(`${APP}#launch=pilot&step=report`);
  // Two versions of the same numbers, and the partner's has no ad spend in it. Its dollars are the partner's own costs.
  const versions = page.getByRole("navigation", { name: "Versions" }).getByRole("link");
  await expect(versions).toHaveCount(2);
  await expect(page.locator(".sheet")).toContainText(/people going on to a store .*\d+ per 100 who started/);
  expect(await page.locator(".sheet").textContent()).not.toMatch(/ad spend|we paid/i);
  await versions.nth(1).click();
  await expect(page.locator(".sheet")).toContainText(/ad spend/i);
  await page.goto(`${APP}#step=report`);
  await page.getByText("More from this run").click();
  await page.getByText("Could this run by itself?").click();
  await expect(page.getByRole("button", { name: "Download the build brief" })).toBeVisible();
  await page.goto("about:blank");
  await page.goto(`${APP}#launch=pilot`);
  await expect(page.locator("main")).toContainText("One is wrong.");
  await expect(page.locator("main")).toContainText("PDF");
});

const PF = "https://jesseliebman.github.io/productfoundry-ai/", CA = "https://jesseliebman.github.io/capability-atlas/", HOME = "https://jesseliebman.github.io/jesse-liebman-portfolio/";

test("everything the case studies link to in an app is there, and does what the link says", async ({ page }) => {
  live();
  const main = page.locator("main");
  const to = async (study: string, name: string) => {
    await open(page, `case-studies/${study}/index.html`);
    await page.getByRole("link", { name, exact: true }).click();
  };
  await to("queryforge", "See which players stay");
  await expect(main).toContainText("Same players, opposite winner.");
  await page.getByLabel("Type a question about these players").fill("retention by country");
  await page.getByRole("button", { name: "Get an answer" }).click();
  await expect(main).toContainText('This data cannot be limited to or split by "country"');
  await to("capability-atlas", "Ask it your own question");
  await expect(main).toContainText("Ask it your own question.");
  await to("capability-atlas", "See a new file fill a gap");
  await expect(main).toContainText("A new file arrived.");
  await to("productfoundry-ai", "See the whole test");
  for (const said of ["A real AI read all 50 ads exactly right.", "There are no mistakes to show", "8 ads had words cut off. The rules flagged only 4.", "as many as 1 in 14 wrong", "1.6 cents"]) await expect(main).toContainText(said);
});

test("the ProductFoundry card opens the page for checking your own ad", async ({ page }) => {
  live();
  await open(page, "index.html");
  await page.locator(".apps .pf").getByRole("link", { name: "Check your own ad" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Did your new ad win, or was it luck?");
});

test("the test ProductFoundry proposes changes one thing, as the case study says", async ({ page }) => {
  live();
  await open(page, "case-studies/productfoundry-ai/index.html");
  const [, before, after] = /"(Save [^"]+)" becomes "([^"]+)"/.exec((await page.locator("#calls").locator("xpath=../..").innerText()))!;
  await page.goto(PF);
  for (const name of ["Turn the screenshots into text", "Turn it into text", "Check all 14 ads", "Connect the numbers", "Do ads with a deadline do better?", "Take out Holiday pies", "Pick a trend", "Test this first", "It's a hunch. I haven't checked.", "See your test"]) await page.getByRole("button", { name }).first().click();
  await expect(page.locator("main")).toContainText(before!);
  await expect(page.locator("main")).toContainText(after!);
  await expect(page.locator("main")).toContainText("Worth testing.");
});

/** The question on each homepage card, by the address it opens. */
async function cards(page: Page): Promise<Record<string, string>> {
  await open(page, "index.html");
  return Object.fromEntries(await page.locator(".apps > li").evaluateAll((all) => all.map((li) => [li.querySelector<HTMLAnchorElement>("a.btn")!.href, li.querySelector("h3")!.textContent!])));
}

/** The name on each homepage button, by the address it opens. */
const names = async (page: Page): Promise<Record<string, string>> => { await open(page, "index.html"); return Object.fromEntries(await page.locator(".apps a.btn").evaluateAll((all) => all.map((a) => [(a as HTMLAnchorElement).href, a.textContent!.replace("Open ", "")]))); };

/** An app ends with the other two, each by name, and a way back here. */
async function endsWith(page: Page, apps: Record<string, string>, own: string): Promise<void> {
  await expect(page.locator(`a[href="${HOME}"]`).first()).toBeVisible();
  for (const [url, name] of Object.entries(apps)) if (url !== own) await expect.soft(page.locator(`main a[href="${url}"]`), url).toHaveText(name);
}

test("QueryForge links to the other apps by name, and back here", async ({ page }) => {
  live();
  const apps = await names(page);
  await page.goto(`${APP}#step=report`);
  await page.getByRole("button", { name: "The ads team's version" }).click();
  await endsWith(page, apps, "https://jesseliebman.github.io/queryforge/");
});

test("ProductFoundry says what its card and case study say, and links to the others and back here", async ({ page }) => {
  live();
  const apps = await names(page), questions = await cards(page), card = page.locator(".apps .pf");
  const [every, minusOne] = await card.locator("tbody tr").evaluateAll((all) => all.map((tr) => [...tr.querySelectorAll("td")].map((c) => c.textContent!)));
  await open(page, "case-studies/productfoundry-ai/index.html");
  const choices = await page.locator('details[name="try"]').evaluateAll((all) => all.map((d) => d.textContent!));
  const press = (name: string | RegExp) => page.getByRole("button", { name }).first().click();
  const main = page.locator("main");
  await page.goto(PF);
  await expect(page.getByRole("heading", { name: questions[PF]! })).toBeVisible();
  await press("Turn the screenshots into text");
  await press("Turn it into text");
  await press("Check all 14 ads");
  await expect(main).toContainText("The sheet said all 14 were live.");
  await press("Connect the numbers");
  // The deadline trend, with the holiday ad and without it.
  const shown = async () => [...(await main.innerText()).matchAll(/(?:Ads with a deadline|All the others)\s+(\d+)/g)].map((m) => m[1]);
  const [deadline] = choices.filter((c) => c.includes("Ads with a deadline"));
  await press("Do ads with a deadline do better?");
  expect(await shown()).toEqual(every);
  expect(every).toEqual(/(\d+) clicks for every 1,000 views\. All the others got (\d+)/.exec(deadline!)!.slice(1));
  await press("Take out Holiday pies");
  expect(await shown()).toEqual(minusOne);
  expect(minusOne).toEqual(/it's (\d+) against (\d+)/.exec(deadline!)!.slice(1));
  await press("Pick a trend");
  await press("Test this first");
  await expect(main).toContainText("Two ads ran both ways. Saying “you” won twice.");
  await press("It's a hunch. I haven't checked.");
  await press("See your test");
  await endsWith(page, apps, PF);
});

test("Capability Atlas says what its card and case study say, and links to the others and back here", async ({ page }) => {
  live();
  const apps = await names(page);
  const [file, item] = await page.locator(".apps .ca dd").allInnerTexts();
  await open(page, "case-studies/capability-atlas/index.html");
  const asks = await page.locator("#try").innerText();
  const choices = await page.locator('details[name="try"]').evaluateAll((all) => all.map((d) => ({ file: d.querySelector("summary")!.textContent!, answer: d.querySelector(".answer")!.textContent!, seen: d.querySelector(".seen")!.textContent! })));
  expect(choices).toHaveLength(3);
  const main = page.locator("main"), press = (name: string | RegExp) => page.getByRole("button", { name }).first().click();
  await page.goto(CA);
  await expect(main).toContainText(asks);
  for (const c of choices) {
    await press(c.file);
    if (c.file === file) await expect(main).toContainText(c.seen);
    await expect(main, c.file).toContainText(/^[^.]+\./.exec(c.answer)![0]);
  }
  expect(choices.map((c) => c.file)).toContain(file);
  await press("Sort the pile");
  for (const q of ["What's working?", "Did it make a difference?", "What should we do next?"]) await press(q);
  await press("See the new page");
  await press(/^Sales forecast/);
  await press(/^Budget planner/);
  await press("See the whole menu");
  await press(item!);
  // The picture's description gives these two counts.
  await expect(main).toContainText(new RegExp(`Before:\\s*${file}\\s*3 files opened\\.\\s*Now:\\s*${item}.*1 press\\.`));
  await endsWith(page, apps, CA);
});
