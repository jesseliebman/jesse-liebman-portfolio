import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { SITE_URL } from "../scripts/sitemap.ts";
import { inEveryState, open, pages } from "./site.ts";

test("there are pages to test", () => {
  expect(pages).toContain("index.html");
  expect(pages.length).toBeGreaterThan(1);
});

for (const path of pages) {
  test.describe(path, () => {
    for (const width of [320, 345, 375, 820, 1280, 1440]) {
      test(`no sideways scroll at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 740 });
        await open(page, path);
        await inEveryState(page, async (state) => {
          const over = await page.evaluate(() => {
            const { scrollWidth, clientWidth } = document.documentElement;
            if (scrollWidth <= clientWidth) return [];
            const wide = [...document.body.querySelectorAll("*")].filter((e) => e.getBoundingClientRect().right > clientWidth + 0.5);
            return [`${scrollWidth}px of page in ${clientWidth}px`, ...wide.slice(0, 5).map((e) => e.outerHTML.slice(0, 120))];
          });
          expect(over, state).toEqual([]);
        });
      });
    }

    for (const width of [345, 820, 1440]) {
      test(`passes axe at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 740 });
        await open(page, path);
        await inEveryState(page, async (state) => {
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), state).toEqual([]);
        });
      });
    }

    test("every internal link, picture and file it points to is there", async ({ page, baseURL }) => {
      const broken: string[] = [];
      page.on("pageerror", (e) => broken.push(`script error: ${e.message}`));
      page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith("/favicon.ico")) broken.push(`${r.status()} ${r.url()}`); });
      await open(page, path);

      const found = await page.evaluate(() => [
        ...[...document.querySelectorAll<HTMLAnchorElement | HTMLLinkElement>("a[href], link[href]")].map((e) => e.href),
        ...[...document.querySelectorAll<HTMLImageElement | HTMLScriptElement>("img[src], script[src]")].map((e) => e.src),
        ...[...document.querySelectorAll<HTMLMetaElement>('meta[property="og:image"], meta[property="og:url"]')].map((e) => e.content),
      ]);
      // A full address on the live site is checked against this build, not against what is live today.
      const local = [...new Set(found)].map((u) => (u.startsWith(SITE_URL) ? baseURL + u.slice(SITE_URL.length) : u));
      const internal = local.filter((u) => new URL(u).origin === new URL(baseURL!).origin);
      expect(internal.length).toBeGreaterThan(0);

      for (const u of internal) {
        const { hash } = new URL(u);
        const res = await page.request.get(u);
        if (!res.ok()) broken.push(`${res.status()} ${u}`);
        else if (hash) {
          await page.goto(u);
          if (!(await page.evaluate((id) => !!document.getElementById(id), decodeURIComponent(hash.slice(1))))) broken.push(`nothing has the id ${u}`);
        }
      }
      expect(broken).toEqual([]);
    });
  });
}

test("every address in the sitemap opens", async ({ page, baseURL }) => {
  const xml = await (await page.request.get("sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]!);
  expect(listed).toHaveLength(pages.length);
  for (const u of listed) expect((await page.request.get(u.replace(SITE_URL, baseURL!))).status(), u).toBe(200);
});

test("a changed style, script or picture gets a new address, so a browser never pairs a new page with old styles", async ({ page }) => {
  for (const path of pages) {
    await open(page, path);
    const files = await page.evaluate(() => [...document.querySelectorAll("link[rel=stylesheet], script[src], img")].map((e) => e.getAttribute("href") ?? e.getAttribute("src")));
    expect(files.length, path).toBeGreaterThan(0);
    for (const f of files) expect(f, path).toMatch(/\?v=[0-9a-f]{10}$/);
  }
});
