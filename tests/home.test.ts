import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { homePages } from "../src/home.ts";

const pages = homePages();
const home = pages.get("index.html")!;
const plain = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&#39;/g, "'").replace(/\s+/g, " ");
const text = plain(home), all = plain([...pages.values()].join(" "));

const section = (id: string) => new RegExp(`<section[^>]* id="${id}".*?</section>`, "s").exec(home)![0];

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
  it("lists only systems that were built under Systems I scaled, and the interview under How I work", () => {
    const under = (id: string) => [...section(id).matchAll(/href="stories\/([^/]+)\//g)].map((m) => m[1]);
    expect(under("stories")).toEqual(["best-ad", "no-onboarding", "five-emails"]);
    expect(under("how")).toEqual(["no-ai", "how-i-learned"]);
    for (const id of ["stories", "how"]) for (const s of under(id)) expect(pages.get(`stories/${s}/index.html`), s).toMatch(new RegExp(`<nav[^>]*><a href="\\.\\./\\.\\./index\\.html#${id}">`));
  });
  it("names each place in the menu the way the place names itself", () => {
    const menu = [...home.matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[1], m[2]]).filter(([id]) => id !== "main");
    expect(menu).toEqual([["work", "Systems I created"], ["stories", "Systems I scaled"], ["family-quest", "Family Quest"], ["how", "How I work"]]);
    for (const [id, label] of menu) if (id !== "family-quest") expect(section(id!)).toContain(`<h2>${label}</h2>`);
    expect(plain(/<p class="sub">(.*?)<\/p>/s.exec(section("family-quest"))![1]!)).toMatch(/^Family Quest /);
  });
  it("asks a question QueryForge can answer, and shows a described result from each app", () => {
    expect(section("work")).toContain("<h3>Which channels bring customers who stick around?</h3>");
    expect(section("work")).not.toMatch(/worth paying|which ads/i);
    for (const s of ["queryforge", "productfoundry-ai", "capability-atlas"]) expect(section("work")).toMatch(new RegExp(`<img src="assets/card-${s}\\.webp" width="960" height="480" loading="lazy" alt="[^"]{40,}">`));
    expect(plain(section("work"))).toContain("Real apps, made-up numbers.");
  });
  it("loads the font early, and only pictures cut to the size of a card", () => {
    expect(home).toContain('<link rel="preload" href="assets/archivo.woff2" as="font" type="font/woff2" crossorigin>');
    const pictures = [...section("work").matchAll(/<img src="([^"]+)"/g)].map((m) => statSync(new URL(`../src/${m[1]}`, import.meta.url)).size);
    expect(pictures).toHaveLength(3);
    expect(pictures.reduce((a, b) => a + b)).toBeLessThan(150_000);
  });
  it("shows what came of each system, and says which figure is an estimate", () => {
    const t = plain(section("stories"));
    for (const s of ["About 2 minutes an ad, down from 15 to 30, by my estimate.", "Two or three of the five items sold out, most weeks.", "I built one set of numbers for four sites and about 20 partners. Then my team ran it without me."]) expect(t).toContain(s);
    expect(section("stories").match(/<li>/g)).toHaveLength(5);
  });
  it("says when the contact button opens LinkedIn", () => {
    for (const m of home.matchAll(/<a [^>]*href="https:\/\/www\.linkedin\.com[^>]*>([^<]+)</g)) expect(m[1]).toContain("LinkedIn");
    expect(home).not.toMatch(/mailto:|tel:|<form/);
  });
  it.each([...pages])("%s has its share tags, its own address and an icon", (path, html) => {
    const base = "https://jesseliebman.github.io/jesse-liebman-portfolio/", url = base + path.replace(/index\.html$/, "");
    const meta = (k: string) => new RegExp(`<meta (?:property|name)="${k}" content="([^"]+)">`).exec(html)?.[1];
    expect(html).toContain(`<link rel="canonical" href="${url}">`);
    expect(html).toContain(`<link rel="icon" href="${path === "index.html" ? "" : "../../"}assets/icon.svg" type="image/svg+xml">`);
    expect(meta("og:url")).toBe(url);
    expect(meta("og:title")).toBe(/<title>(.*?)<\/title>/.exec(html)![1]);
    expect(meta("og:description")).toBe(meta("description"));
    expect(meta("og:type")).toBe(path === "index.html" ? "website" : "article");
    expect(meta("og:image")).toBe(`${base}assets/share-home.png`);
    expect(meta("og:image:alt")).toBeTruthy();
    expect(meta("twitter:card")).toBe("summary_large_image");
  });
  it("links every story, and opens every app and its case study", () => {
    for (const p of pages.keys()) if (p !== "index.html") expect(home).toContain(`href="${p}"`);
    for (const s of ["queryforge", "productfoundry-ai", "capability-atlas"]) {
      expect(home).toContain(`href="https://jesseliebman.github.io/${s}/"`);
      expect(home).toContain(`href="case-studies/${s}/index.html"`);
    }
  });
  it("states career facts the way they were confirmed", () => {
    for (const s of ["four sites and about 20 partners", "Before: 21 days.", "After: 3 days.", "a working tool in six months"]) expect(text).toContain(s);
    for (const s of ["of the people who finished the free trial and the setup, more than nine in ten", "I refereed basketball for 26 years, 15 of them at the college level"]) expect(all).toContain(s);
    expect(all).toContain("By my estimate, one ad used to take 15 to 30 minutes.");
    expect(all).toContain("It took me three months to piece it together.");
  });
  it("stays short: one idea a section, and the longer stories one press away", () => {
    const words = plain(/<main.*<\/main>/s.exec(home)![0]).trim().split(" ").length;
    expect(words).toBeLessThanOrEqual(445);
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
