import { expect, test } from "@playwright/test";
import { caseStudies, open } from "./site.ts";

const sizes = [{ width: 345, height: 740 }, { width: 1440, height: 900 }];

test.describe("the report card on the homepage", () => {
  for (const viewport of sizes) {
    test(`pressing the button changes the result where you can see it, at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, "index.html");
      const button = page.locator("#fix"), result = page.locator("#result");
      const before = await result.innerText(), label = await button.innerText();

      await button.click();
      await expect(result).not.toHaveText(before, { useInnerText: true });
      await expect(button).not.toHaveText(label);
      await expect(result).toBeInViewport({ ratio: 1 });
      await expect(button).toBeInViewport({ ratio: 1 });

      await button.click();
      await expect(result).toHaveText(before, { useInnerText: true });
      await expect(button).toHaveText(label);
    });
  }

  test("works from the keyboard", async ({ page }) => {
    await open(page, "index.html");
    const button = page.locator("#fix"), result = page.locator("#result");
    const before = await result.innerText();
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(result).not.toHaveText(before, { useInnerText: true });
    await expect(button).toBeFocused();
  });

  test.describe("with no script", () => {
    test.use({ javaScriptEnabled: false });
    test("shows the result and no dead button", async ({ page }) => {
      await page.goto("index.html");
      await expect(page.locator("#fix")).toBeHidden();
      await expect(page.locator("#result")).toHaveText(/\S/);
    });
  });
});

for (const width of [390, 1362]) test(`no line on the homepage breaks onto a second line at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  await open(page, "index.html");
  for (const button of await page.locator(".unfold:visible").all()) await button.click();
  // The QueryForge question is kept word for word, because the app answers it. On a phone it gets two lines, and so does
  // the sentence under a heading, because cut to one line some of them only made sense if you knew the story.
  // The lines marked .told, such as the budget tool's and the ad system's, get two lines on a laptop and four on a phone.
  const broken = await page.evaluate((phone) => [...document.querySelectorAll("main h1 span, main .big span, main h2, main h3, main p:not(.acts, .bar, .ai, :has(a)), main .ai span, main li:not(:has(*)), main dt, main dd, main a:not(.big a), main button, main figcaption")].filter((e) => {
    // Only the words are measured, because a link's box is taller than its line. The headline number is two spans, one line each.
    const tops = new Set<number>(), words = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) { const r = document.createRange(); r.selectNodeContents(words.currentNode); for (const x of r.getClientRects()) tops.add(Math.round(x.top)); }
    return tops.size > (e.matches(".told, .told a") ? (phone ? 4 : 2) : phone && e.matches(".qf h3, .hero .sub, .rows h3 + p, .rules h3 + p, .facts p, .made") ? 2 : 1);
  }).map((e) => e.textContent), width === 390);
  expect(broken).toEqual([]);
});

for (const width of [320, 345, 375, 390, 430]) test(`the QueryForge question reads as one line or two whole phrases at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  await open(page, "index.html");
  const lines = await page.locator(".qf h3").evaluate((e) => {
    const text = e.firstChild as Text, out = new Map<number, string[]>();
    for (const m of text.data.matchAll(/\S+/g)) {
      const r = document.createRange();
      r.setStart(text, m.index);
      r.setEnd(text, m.index + m[0].length);
      const top = Math.round(r.getBoundingClientRect().top);
      out.set(top, [...(out.get(top) ?? []), m[0]]);
    }
    return [...out.values()].map((words) => words.join(" "));
  });
  expect(lines.join(" ")).toBe("Which stores are people heading to?");
  expect(lines.length).toBeLessThanOrEqual(2);
  if (lines.length === 2) expect(lines).toEqual(["Which stores are", "people heading to?"]);
});

for (const path of ["index.html", ...caseStudies]) for (const width of [320, 345, 390])
  test(`${path}: the menu is short, every link in it shows, and each is big enough to press, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await open(page, path);
    expect((await page.locator("header").boundingBox())!.height).toBeLessThanOrEqual(110);
    const links = page.locator("header a");
    await expect(links).toHaveText(["Jesse Liebman", "Systems I created", "Systems I scaled", "Family Quest", "How I work"]);
    for (const link of await links.all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
      const box = (await link.boundingBox())!;
      expect(Math.min(box.width, box.height), await link.innerText()).toBeGreaterThanOrEqual(44);
      // Nothing spills out of its box.
      expect(await link.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
    }
  });

for (const width of [320, 345, 390, 430]) test(`the homepage menu stays in reach in one slim row, and never covers a heading, at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 740 });
  await open(page, "index.html");
  const links = page.locator("header nav a"), header = page.locator("header");
  for (const link of await links.all()) {
    await link.click();
    const heading = page.locator((await link.getAttribute("href"))!).locator("h2");
    await expect(heading).toBeInViewport({ ratio: 1 });
    const bar = (await header.boundingBox())!, bottom = bar.y + bar.height;
    expect(bottom).toBeGreaterThan(43);
    expect(bottom).toBeLessThanOrEqual(56);
    expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(bottom);
    for (const l of await links.all()) await expect(l).toBeInViewport({ ratio: 1 });
  }
  // Tabbing backwards scrolls up, and what has focus isn't left under the menu.
  await page.locator("footer a").focus();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Shift+Tab");
    const { top, under } = await page.evaluate(() => ({ top: document.activeElement!.getBoundingClientRect().top, under: document.querySelector("header")!.getBoundingClientRect().bottom }));
    expect(top).toBeGreaterThanOrEqual(under - 1);
  }
});

for (const width of [345, 1440]) test(`the Family Quest picture holds its space before it loads, at ${width}px`, async ({ page }) => {
  // Firefox sizes a picture by its alt text until it loads. The page grew as you scrolled, and a press on the 21 days button could miss.
  await page.setViewportSize({ width, height: 800 });
  const height = () => page.locator("#family-quest").evaluate((e) => e.getBoundingClientRect().height);
  let send = () => {};
  const held = new Promise<void>((done) => { send = done; });
  await page.route("**/family-quest.jpg", async (route) => { await held; await route.continue(); });
  await page.goto("index.html", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  const before = await height();
  send();
  const picture = page.locator("#family-quest img");
  await picture.scrollIntoViewIfNeeded();
  await expect.poll(() => picture.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
  expect(await height()).toBeCloseTo(before, 1);
});

test("the homepage is 5,000px or less on a 345px phone", async ({ page }) => {
  await page.setViewportSize({ width: 345, height: 740 });
  await open(page, "index.html");
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(5000);
});

test("the career page is laid out like the past work on the homepage, on a laptop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const shape = (rows: string) => page.locator(rows).evaluateAll((all) => all.map((li) => {
    const [where, job] = [li.querySelector(".where")!, li.querySelector("h2, h3")!.parentElement!], text = getComputedStyle(job.querySelector("p")!);
    return [where.getBoundingClientRect().left, job.getBoundingClientRect().left, text.fontSize, text.color].join(" ");
  }));
  await open(page, "index.html");
  const [home] = await shape("#stories .rows > li");
  await open(page, "career/index.html");
  const jobs = await shape(".jobs > li");
  expect(jobs).toHaveLength(8);
  expect([...new Set(jobs)]).toEqual([home]);
  // Every job has one link to its story, big enough to press.
  const links = await page.locator(".jobs > li").evaluateAll((all) => all.map((li) => [...li.querySelectorAll("a")].map((a) => a.getBoundingClientRect().height)));
  for (const l of links) { expect(l).toHaveLength(1); expect(l[0]).toBeGreaterThanOrEqual(44); }
  // Room to breathe between jobs, and still a short page. It was 1,400 before each job got a line for its link.
  expect(await page.locator(".jobs > li").evaluateAll((all) => Math.min(...all.map((li) => parseFloat(getComputedStyle(li).paddingTop))))).toBeGreaterThanOrEqual(20);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(1600);
});

test("there is a case study to test", () => expect(caseStudies.length).toBeGreaterThan(0));

for (const path of caseStudies) {
  test.describe(path, () => {
    test("each choice opens its own answer and closes the others", async ({ page }) => {
      await open(page, path);
      const choices = page.locator('details[name="try"]');
      const n = await choices.count();
      expect(n).toBeGreaterThan(1);
      const answers = new Set<string>();
      // Backwards, because the first one is already open.
      for (let i = n - 1; i >= 0; i--) {
        await choices.nth(i).locator("summary").click();
        for (let j = 0; j < n; j++) await expect(choices.nth(j)).toHaveJSProperty("open", j === i);
        const answer = choices.nth(i).locator(":scope > :not(summary)").first();
        await expect(answer).toBeVisible();
        answers.add(await answer.innerText());
      }
      expect(answers.size).toBe(n);
    });

    test("the choices work from the keyboard", async ({ page }) => {
      await open(page, path);
      const choices = page.locator('details[name="try"]');
      await choices.first().locator("summary").focus();
      // Close the first one, so the next Tab goes to the next choice and not into the answer.
      await page.keyboard.press("Enter");
      await expect(choices.first()).toHaveJSProperty("open", false);
      await page.keyboard.press("Tab");
      await expect(choices.nth(1).locator("summary")).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(choices.nth(1)).toHaveJSProperty("open", true);
    });
  });
}

for (const width of [320, 345, 390, 430]) {
  test(`the title, the opening lines and the first system each fit one line at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("index.html");
    const wrapped = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>(".who, .result .big")]
      .filter((e) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1; })
      .map((e) => e.innerText));
    expect(wrapped).toEqual([]);
  });
}

const reading = [...caseStudies, "career/index.html", ...["four-sites", "budget-tool", "best-ad", "no-onboarding", "five-emails", "no-ai", "how-i-learned", "family-quest", "day-one", "the-line", "eight-ways", "expert-voice", "missed-number"].map((s) => `stories/${s}/index.html`)];
for (const path of reading)
  test(`${path}: headings and labels hold one line on a laptop, and no big block is bright yellow`, async ({ page }) => {
    await page.setViewportSize({ width: 1362, height: 800 });
    await open(page, path);
    await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
    const bad = await page.evaluate(() => {
      const lines = (e: Element) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; };
      return [
        ...[...document.querySelectorAll("h2, h3, .lede, .point, .trade dd, .steps li, .btn")].filter((e) => !e.closest("#proof *, .fold .inside > .lede") && lines(e) > 1).map((e) => `wraps: ${e.textContent}`),
        ...[...document.querySelectorAll("main *")].filter((e) => getComputedStyle(e).backgroundColor === "rgb(255, 207, 26)" && e.getBoundingClientRect().height > 80).map((e) => `bright yellow: ${e.className}`),
      ];
    });
    expect(bad).toEqual([]);
  });

for (const width of [320, 390, 1280])
  test(`the Family Quest walkthrough goes one step at a time, and asks nothing of the demo until it's started, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const asked: string[] = [];
    await page.route(/familia-quest-demo/, (r) => { asked.push(r.request().url()); return r.fulfill({ contentType: "text/html", body: "<h1>The demo</h1><div style='height: 3000px'></div>" }); });
    await page.goto("stories/family-quest/index.html");
    expect(asked).toEqual([]);
    const start = page.getByRole("link", { name: "Start the demo" });
    await expect(start).toBeInViewport({ ratio: 1 });
    // The steps are for the demo. The page itself doesn't give them away first.
    await expect(page.getByText("Run bedtime")).toBeHidden();
    await start.press("Enter");
    await expect(page.frameLocator("iframe").getByText("The demo")).toBeVisible();
    const step = page.locator("#steps > li:visible"), at = () => page.frames()[1]!.url().split("#/")[1];
    // The app gets most of the window, with the step beside it or above it.
    const app = (await page.locator("iframe").boundingBox())!;
    expect(app.width * app.height).toBeGreaterThan(width * 800 * 0.7);
    expect(app.y + app.height).toBeLessThanOrEqual(800);
    const go = ["today?try=bedtime", "rewards?try=prize", "calm?try=1", "today?try=helper"];
    for (const [i, screen] of go.entries()) {
      if (i) await page.getByRole("button", { name: "Next step" }).click();
      await expect(page.locator("#tour-count")).toHaveText(`Step ${i + 1} of 4`);
      await expect(step).toHaveCount(1);
      await expect(step.getByRole("heading")).toBeFocused();
      // Close stays beside the count at every step, whatever else is in the row.
      const [count, close] = [(await page.locator("#tour-count").boundingBox())!, (await page.getByRole("button", { name: "Close" }).boundingBox())!];
      expect(Math.abs(count.y + count.height / 2 - close.y - close.height / 2)).toBeLessThan(6);
      await expect.poll(at).toBe(screen);
    }
    // A screen starts at its top, however far down somebody was on the one before.
    const down = () => page.frames()[1]!.evaluate(() => scrollY);
    await page.frames()[1]!.evaluate(() => scrollTo(0, 900));
    expect(await down()).toBe(900);
    await page.getByRole("button", { name: "Back" }).click();
    await expect.poll(at).toBe("calm?try=1");
    await expect(page.frameLocator("iframe").getByText("The demo")).toBeVisible();
    expect(await down()).toBe(0);
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.getByRole("button", { name: "Next step" })).toBeHidden();
    await expect(page.getByRole("link", { name: "See the three apps I built" })).toBeInViewport({ ratio: 1 });
    await expect(page.locator("iframe")).toHaveCount(1);
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(start).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("the Family Quest page lists the steps, and the button opens the demo at its own address", async ({ page }) => {
    await page.goto("stories/family-quest/index.html");
    await expect(page.locator("#list > li:visible")).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Start the demo" })).toHaveAttribute("href", "https://familia-quest-demo.web.app");
  });
});

for (const width of [320, 345, 1440]) test(`the stories without a drawing are on the homepage, one line each and big enough to press, at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("index.html");
  const heights = await page.locator("#stories .others a").evaluateAll((all) => all.map((a) => a.getBoundingClientRect().height));
  expect(heights).toHaveLength(5);
  // 44px is one line. A second line would make it 68.
  for (const h of heights) { expect(h).toBeGreaterThanOrEqual(44); expect(h).toBeLessThan(60); }
});

const phonePages = ["index.html", "career/index.html", "stories/four-sites/index.html", "stories/how-i-learned/index.html", "stories/family-quest/index.html", ...caseStudies];
for (const path of phonePages) test(`${path}: a phone gets one typeface and four sizes, open or folded`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, path);
  for (const button of await page.locator(".unfold:visible").all()) await button.click();
  await page.evaluate(() => { for (const d of document.querySelectorAll("details")) d.open = true; });
  const odd = await page.evaluate(() => {
    const out = new Set<string>(), words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) {
      const e = words.currentNode.parentElement!;
      // Words inside a drawing scale with the drawing.
      if (!words.currentNode.textContent!.trim() || !e.checkVisibility() || e.closest("script, svg, code")) continue;
      // Four labels across a phone fit at 15px and spill out at 16.
      if (e.matches("header nav a")) continue;
      const { fontSize, fontStyle, fontFamily } = getComputedStyle(e);
      if (!["16px", "18px", "22px", "28px"].includes(fontSize) || fontStyle !== "normal" || !fontFamily.startsWith("Overpass")) out.add(`${fontSize} ${fontStyle} ${fontFamily}: ${e.textContent!.trim().slice(0, 40)}`);
    }
    return [...out];
  });
  expect(odd).toEqual([]);
});

test("the homepage on a phone starts at 380 words or fewer, and every fold opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 345, height: 740 });
  await open(page, "index.html");
  // It was 542 words, all at once.
  expect((await page.locator("body").innerText()).split(/\s+/).filter(Boolean).length).toBeLessThanOrEqual(380);
  const buttons = page.locator(".unfold");
  await expect(buttons).toHaveCount(4);
  for (const button of await buttons.all()) {
    const what = page.locator(`#${await button.getAttribute("aria-controls")}`);
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await expect(what).toBeHidden();
    await button.press("Enter");
    await expect(what).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await button.press("Enter");
    await expect(what).toBeHidden();
  }
});

test("a laptop shows everything, with no fold buttons", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ["index.html", ...caseStudies]) {
    await open(page, path);
    await expect(page.locator(".unfold:visible")).toHaveCount(0);
    for (const e of await page.locator(".tuck, .tuck-rest > li, #stories .rows p, #how .rules p").all()) await expect(e).toBeVisible();
  }
});

test.describe("a phone without scripts", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 345, height: 740 } });
  test("shows what the folds hold, and no dead button", async ({ page }) => {
    for (const path of ["index.html", ...caseStudies]) {
      await page.goto(path);
      await expect(page.locator(".unfold:visible")).toHaveCount(0);
      for (const e of await page.locator(".tuck, .tuck-rest > li").all()) await expect(e).toBeVisible();
    }
  });
});
