import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { homePages } from "../src/home.ts";

const pages = homePages();
const home = pages.get("index.html")!;
const plain = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&#39;/g, "'").replace(/\s+/g, " ");
const text = plain(home), all = plain([...pages.values()].join(" "));

describe("homepage and work stories", () => {
  it("opens with the approved line", () => {
    expect(plain(/<h1>(.*?)<\/h1>/s.exec(home)![1]!).trim()).toBe("I am a systems creator. Then I scale them.");
  });
  it("leads from each story to the next, in the order the homepage shows them", () => {
    const order = ["best-ad", "no-onboarding", "five-emails", "no-ai"];
    const at = order.map((s) => home.indexOf(`href="stories/${s}/index.html"`));
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    order.slice(1).forEach((next, i) => {
      const from = pages.get(`stories/${order[i]}/index.html`)!, h1 = /<h1[^>]*>(.*?)<\/h1>/s.exec(pages.get(`stories/${next}/index.html`)!)![1]!;
      const label = new RegExp(`href="\\.\\./${next}/index\\.html"[^>]*>(.*?)</a>`, "s").exec(from)?.[1];
      expect(plain(label ?? "").trim()).toBe(`Next: ${plain(h1).trim()}`);
    });
  });
  it("links every story, and opens every app and its case study", () => {
    for (const p of pages.keys()) if (p !== "index.html") expect(home).toContain(`href="${p}"`);
    for (const s of ["queryforge", "productfoundry-ai", "capability-atlas"]) {
      expect(home).toContain(`href="https://jesseliebman.github.io/${s}/"`);
      expect(home).toContain(`href="case-studies/${s}/index.html"`);
    }
  });
  it("states career facts the way they were confirmed", () => {
    for (const s of ["about 20 sites", "Before: 21 days.", "After: 3 days.", "a working tool in six months"]) expect(text).toContain(s);
    for (const s of ["of the people who finished the free trial and the setup, more than nine in ten", "I refereed basketball for 26 years, 15 of them at the college level"]) expect(all).toContain(s);
    expect(all).toContain("By my estimate, one ad used to take 15 to 30 minutes.");
    expect(all).toContain("It took me three months to piece it together.");
  });
  it("stays short: one idea a section, and the longer stories one press away", () => {
    const words = plain(/<main.*<\/main>/s.exec(home)![0]).trim().split(" ").length;
    expect(words).toBeLessThanOrEqual(420);
    expect(home.match(/<section/g)!.length).toBeLessThanOrEqual(5);
  });
  it("links only the public Family Quest demo, never its private source", () => {
    expect(home).toContain('href="https://familia-quest-demo.web.app"');
    expect([...pages.values()].join()).not.toMatch(/github\.com\/jesseliebman\/[^"]*(quest|familia)/i);
  });
  it("is ready to be found, holds nothing left over from the preview, and loads nothing from another host", () => {
    const src = [...pages.values()].join() + ["home.css", "home.js"].map((f) => readFileSync(new URL(`../src/home/${f}`, import.meta.url), "utf8")).join();
    expect(src).not.toMatch(/noindex|preview|data-open|base64/i);
    expect(src).not.toMatch(/(src|url)\s*[=(]\s*["']?https?:|fetch\(|localStorage|innerHTML/);
  });
});
