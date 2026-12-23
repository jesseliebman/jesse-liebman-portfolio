import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "../src/content.ts";

const read = (f: string) => readFileSync(new URL(`../prototypes/home/${f}`, import.meta.url), "utf8");
const html = read("index.html");
const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

describe("homepage proposal", () => {
  it("is not part of the published site", () => {
    expect(readFileSync(new URL("../scripts/build.ts", import.meta.url), "utf8")).not.toMatch(/prototypes/);
    expect(html).toContain('<meta name="robots" content="noindex">');
  });
  it("keeps the live site's honesty rules: no employer names, no numeric experience claims, no contact details", () => {
    expect(text).not.toMatch(/warner|wbgames|\bwb\b|amazon/i);
    expect(text).not.toMatch(/\b\d+\+?\s*years\b/i);
    expect(html).not.toMatch(/mailto:|tel:/);
    expect(text).toContain("No employer code, data, documents, or branding is used.");
  });
  it("states career figures the way they were confirmed", () => {
    for (const s of ["about 20 sites", "that could cost $2.5 million to run", "of the folks who finished the free trial and the setup, more than nine in ten", "a working tool in six months"]) expect(text).toContain(s);
    expect(text).not.toMatch(/\$1\.5 million|15 minutes/);
  });
  it("shows every built project with its live link and case study", () => {
    for (const p of site.projects) {
      expect(html).toContain(`href="${p.demoUrl}"`);
      expect(html).toContain(`/case-studies/${p.slug}/`);
    }
  });
  it("puts experience before the projects, and gives every project a plain so-what", () => {
    expect(html.indexOf('id="where"')).toBeLessThan(html.indexOf('id="work"'));
    for (const block of html.split("<article").slice(1)) expect(block).toContain("<b>So what?</b>");
    expect(text).toContain("The companies inside are made up.");
  });
  it("keeps to what is true today: no book, refereeing in the past, only the public demo of Family Quest", () => {
    expect(text).not.toMatch(/painted tiger|\bbook on\b|author/i);
    expect(text).toContain("I used to referee basketball");
    expect(html).toContain('href="https://familia-quest-demo.web.app"');
    expect(html).not.toMatch(/github\.com\/jesseliebman\/[^"]*quest/i);
  });
  it("has one h1, never skips a heading level, and every in-page link lands", () => {
    const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    for (let i = 1; i < levels.length; i++) expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
    for (const m of html.matchAll(/href="#([^"]+)"/g)) expect(html).toContain(`id="${m[1]}"`);
  });
  it("loads nothing from another host", () => {
    expect(html + read("style.css") + read("script.js")).not.toMatch(/(src|url)\s*[=(]\s*["']?https?:|fetch\(|localStorage|innerHTML/);
  });
});
