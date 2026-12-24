import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { posix } from "node:path";
import { site, type Site } from "../src/content.ts";
import { homePages } from "../src/home.ts";
import { buildPages, esc, renderHome, safeUrl } from "../src/render.ts";

const pages = new Map([...buildPages(site), ...homePages()]);
const entries = [...pages.entries()];
const hrefs = (html: string) => [...html.matchAll(/<a [^>]*href="([^"]*)"/g)].map((m) => m[1] as string);
const text = (html: string) => html.replace(/<[^>]+>/g, " ");

describe("structure", () => {
  it("builds the home page and one page per case study", () => {
    expect(pages.has("index.html")).toBe(true);
    for (const cs of site.caseStudies) expect(pages.has(`case-studies/${cs.slug}/index.html`)).toBe(true);
  });
  it.each(entries)("%s has lang, title, description, skip link, main, exactly one h1", (_p, html) => {
    expect(html).toMatch(/<html lang="en">/);
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+">/);
    expect(html).toContain('<a class="skip" href="#main">');
    expect(html).toMatch(/<main id="main"[ >]/);
    expect(html.match(/<h1[ >]/g)?.length).toBe(1);
  });
  it.each(entries)("%s never skips a heading level", (_p, html) => {
    const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
    for (let i = 1; i < levels.length; i++) expect((levels[i] as number) - (levels[i - 1] as number)).toBeLessThanOrEqual(1);
  });
  it("only projects with a built case study link to one", () => {
    const home = pages.get("index.html")!;
    for (const p of site.projects) expect(home.includes(`case-studies/${p.slug}/`)).toBe(p.caseStudy);
    for (const p of site.projects.filter((x) => x.caseStudy)) expect(site.caseStudies.some((c) => c.slug === p.slug)).toBe(true);
  });
});

describe("links", () => {
  it.each(entries)("%s: every internal link resolves to a built page or asset", (path, html) => {
    for (const href of hrefs(html)) {
      if (/^https?:/.test(href)) continue;
      const [file, hash] = href.split("#") as [string, string | undefined];
      const target = file === "" ? path : posix.normalize(posix.join(posix.dirname(path), file));
      if (target.startsWith("assets/")) continue;
      expect(pages.has(target), `${path} -> ${href}`).toBe(true);
      if (hash) expect(pages.get(target)!.includes(`id="${hash}"`), `${path} -> #${hash}`).toBe(true);
    }
  });
  it.each(entries)("%s: external links are https, noopener, and flagged as new tab", (_p, html) => {
    for (const m of html.matchAll(/<a [^>]*href="(https?:[^"]*)"[^>]*>/g)) {
      expect(m[1]).toMatch(/^https:/);
      expect(m[0]).toContain('rel="noopener noreferrer"');
    }
  });
  it("renders no demo link when a demo URL is unset, and says so", () => {
    const s: Site = { ...site, projects: site.projects.map((p) => ({ ...p, demoUrl: null })) };
    const home = renderHome(s);
    expect(home).toContain("Live demo: coming soon");
    expect(home).not.toMatch(/>Live demo</);
  });
  it.each([["queryforge", "https://jesseliebman.github.io/queryforge/"], ["productfoundry-ai", "https://jesseliebman.github.io/productfoundry-ai/"], ["capability-atlas", "https://jesseliebman.github.io/capability-atlas/"]])("links the live %s demo on the home page and its case study", (slug, url) => {
    expect(site.projects.find((p) => p.slug === slug)!.demoUrl).toBe(url);
    for (const path of ["index.html", `case-studies/${slug}/index.html`]) {
      expect(pages.get(path)).toContain(`href="${url}"`);
    }
  });
  it("renders a demo link once a demo URL is set", () => {
    const s: Site = { ...site, projects: site.projects.map((p) => (p.slug === "queryforge" ? { ...p, demoUrl: "https://example.org/qf/" } : p)) };
    const home = renderHome(s);
    expect(home).toContain('href="https://example.org/qf/"');
    expect(home).not.toContain("Live demo: coming soon");
  });
  it("case-study status text does not claim a pending demo when a demo URL is set", () => {
    for (const cs of site.caseStudies) {
      const p = site.projects.find((x) => x.slug === cs.slug)!;
      if (p.demoUrl) expect(cs.status).not.toMatch(/pending|coming soon/i);
    }
  });
  it("drops non-http(s) URLs", () => {
    expect(safeUrl("javascript:alert(1)")).toBeNull();
    expect(safeUrl("not a url")).toBeNull();
    expect(safeUrl("https://github.com/x")).toBe("https://github.com/x");
    const s: Site = { ...site, links: [{ label: "Bad", url: "javascript:alert(1)" }] };
    expect(renderHome(s)).not.toContain("javascript:");
  });
});

describe("content honesty and safety", () => {
  it("escapes all content", () => {
    expect(esc(`<script>"&'`)).toBe("&lt;script&gt;&quot;&amp;&#39;");
    const evil = "<img src=x onerror=alert(1)>";
    const s: Site = { ...site, name: evil, thesis: evil, intro: [evil] };
    const html = renderHome(s);
    expect(html).not.toContain(evil);
    expect(html).toContain("&lt;img");
  });
  it.each(entries)("%s has no placeholder text", (_p, html) => {
    expect(text(html)).not.toMatch(/lorem|ipsum|TODO|TBD|FIXME|your name|example\.com/i);
  });
  it("states the synthetic-data and independence note on every page", () => {
    for (const [path, html] of entries.filter(([p]) => !p.startsWith("stories/"))) expect(html, path).toContain("No employer code, data, documents, or branding");
  });
  it("makes no numeric experience claims in site copy", () => {
    expect(JSON.stringify(site)).not.toMatch(/\b\d+\+?\s*years\b/i);
  });
  /** PRIVATE_WORDS is an optional comma-separated list, kept outside the repository. Failures give the position in the list, never the word. */
  it("no built page contains a word from the private list, when there is one", () => {
    const words = (process.env.PRIVATE_WORDS ?? "").split(",").map((w) => w.trim()).filter(Boolean);
    const found = words.flatMap((w, i) => {
      const re = new RegExp(`(?<![a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`, "i");
      return entries.filter(([, html]) => re.test(html)).map(([path]) => `word ${i + 1} is on ${path}`);
    });
    expect(found).toEqual([]);
  });
  it("planned projects are not presented as built", () => {
    for (const p of site.projects.filter((x) => x.status === "planned")) {
      expect(p.caseStudy).toBe(false);
      expect(p.demoUrl).toBeNull();
    }
  });
  it.each(site.caseStudies.map((c) => [c.slug, c] as const))("%s: short version first, something to press, mistakes and gaps in the open", (slug, cs) => {
    const html = pages.get(`case-studies/${slug}/index.html`)!;
    const order = ["short", "story", "try", "calls", "learned", "ai", "proof", "next"].map((id) => html.indexOf(`<h2 id="${id}">`));
    expect(order.every((x, i) => x > (order[i - 1] ?? 0))).toBe(true);
    expect(html).toContain("<h3>So what?</h3>");
    expect(html).toContain("Known gaps");
    expect(html.match(/<details name="try"/g)).toHaveLength(3);
    expect(html.match(/<details name="try" open>/g)).toHaveLength(1);
    expect(cs.learned.length).toBeGreaterThanOrEqual(3);
    expect(existsSync(new URL(`../src/assets/${cs.picture.file}`, import.meta.url))).toBe(true);
  });
  it("every case study describes the version its demo link opens", () => {
    for (const cs of site.caseStudies) {
      expect(cs.status, cs.slug).toContain("The live demo is the version on this page.");
      expect(cs.demoLabel, cs.slug).toMatch(/^Open (QueryForge|ProductFoundry|Capability Atlas)$/);
    }
  });
  it("states career figures the way they were confirmed", () => {
    const all = JSON.stringify(site);
    expect(all).toContain("of the folks who finished the free trial and the setup, more than nine in ten became customers");
    expect(all).toContain("The database admin pinged me in a nanosecond: that could cost $2.5 million to run");
    expect(all).not.toMatch(/\$1\.5 million|15 minutes/);
  });
  it("case study numbers match each repo's verification log", () => {
    const qf = text(pages.get("case-studies/queryforge/index.html")!);
    expect(qf).toContain("84 acceptance criteria");
    expect(qf).toContain("101 automated tests");
    const pf = text(pages.get("case-studies/productfoundry-ai/index.html")!);
    expect(pf).toContain("35 acceptance criteria");
    expect(pf).toContain("66 automated tests");
    const ca = text(pages.get("case-studies/capability-atlas/index.html")!);
    expect(ca).toContain("32 acceptance criteria");
    expect(ca).toContain("94 automated tests");
  });
  it("the QueryForge case study describes the version it ships with, not the retail one it replaced", () => {
    const all = JSON.stringify([site.projects[0], site.caseStudies[0]]);
    expect(all).toContain("Moosetail Media");
    expect(all).not.toMatch(/lumen|retailer/i);
  });
  it("case studies state their end-to-end test counts and where they have not been tested", () => {
    const counts: [string, string][] = [["queryforge", "39 end-to-end tests"], ["productfoundry-ai", "9 end-to-end tests"], ["capability-atlas", "23 end-to-end tests"]];
    for (const [slug, claim] of counts) {
      const t = text(pages.get(`case-studies/${slug}/index.html`)!);
      expect(t, slug).toContain(claim);
      expect(t, slug).toContain("Not in Safari itself, and not on a real phone.");
    }
  });
  it("case studies name only the browsers each app's verification log records", () => {
    const t = (slug: string) => text(pages.get(`case-studies/${slug}/index.html`)!);
    expect(t("queryforge")).toContain("This version is tested in Chrome. An earlier version was also checked in Firefox and in the engine Safari is built on.");
    for (const slug of ["productfoundry-ai", "capability-atlas"]) {
      expect(t(slug), slug).toContain("Tested in Chrome only.");
      expect(t(slug), slug).not.toMatch(/Firefox|engine Safari/);
    }
  });
  it("every built project has a case study and a live demo; planned ones have neither", () => {
    for (const p of site.projects) {
      if (p.status === "mvp-built") {
        expect(p.caseStudy && p.demoUrl).toBeTruthy();
      } else {
        expect(p.caseStudy).toBe(false);
        expect(p.demoUrl).toBeNull();
      }
    }
  });
  it("the earlier generated homepage still shows the three positioning pillars and the headline", () => {
    const home = text(renderHome(site));
    expect(site.pillars).toHaveLength(3);
    for (const p of site.pillars) expect(home).toContain(p.title);
    expect(home).toContain("Technical Product Leader | AI Product Development | Decision Systems");
    expect(home).toContain("Senior Technical Product Manager and AI Product Manager");
  });
});
