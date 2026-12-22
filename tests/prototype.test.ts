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
  it("shows every built project with its live link and case study", () => {
    for (const p of site.projects) {
      expect(html).toContain(`href="${p.demoUrl}"`);
      expect(html).toContain(`/case-studies/${p.slug}/`);
    }
  });
  it("puts experience before the projects, and labels the hero example as invented", () => {
    expect(html.indexOf('id="seats"')).toBeLessThan(html.indexOf('id="work"'));
    expect(text).toContain("An invented example.");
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
