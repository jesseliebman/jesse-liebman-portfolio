import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { posix } from "node:path";
import { site, type Site } from "../src/content.ts";
import { homePages } from "../src/home.ts";
import { buildPages, esc, renderHome, safeUrl, SITE_URL } from "../src/render.ts";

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
  it.each(entries)("%s: external links are https and noopener", (_p, html) => {
    for (const m of html.matchAll(/<a [^>]*href="(https?:[^"]*)"[^>]*>/g)) {
      expect(m[1]).toMatch(/^https:/);
      expect(m[0]).toContain('rel="noopener noreferrer"');
    }
  });
  it.each(site.caseStudies.map((c) => c.slug))("%s: every link opens in the same tab, and the nav matches the homepage", (slug) => {
    const html = pages.get(`case-studies/${slug}/index.html`)!;
    expect(html).toContain(`href="https://jesseliebman.github.io/${slug}/" rel="noopener noreferrer">Open `);
    expect(html).not.toMatch(/target=|new tab/);
    const nav = /<nav[^>]*>(.*?)<\/nav>/s.exec(html)![1]!;
    expect([...nav.matchAll(/<a href="[^"]*#([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[1], m[2]])).toEqual([["work", "Systems I created"], ["stories", "Systems I scaled"], ["family-quest", "Family Quest"], ["how", "How I work"]]);
  });
  it("productfoundry-ai: saying the earlier version is still there links to it", () => {
    expect(pages.get("case-studies/productfoundry-ai/index.html")).toContain(`<a href="https://jesseliebman.github.io/productfoundry-ai/second-version/" rel="noopener noreferrer">The earlier version, about why people quit setup, is still there too.</a>`);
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
  // The stories and the career page are about real jobs, and show no app or made-up data.
  it("states the synthetic-data and independence note on every page that shows an app", () => {
    for (const [path, html] of entries.filter(([p]) => !/^(stories|career)\//.test(p))) expect(html, path).toContain("No employer code, data, documents, or branding");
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
    expect(html).toContain("The most important known gap");
    expect(html.match(/<details name="try"/g)).toHaveLength(3);
    expect(html.match(/<details name="try" open>/g)).toHaveLength(1);
    expect(cs.learned.length).toBeGreaterThanOrEqual(3);
    expect(existsSync(new URL(`../src/assets/${cs.picture.file}`, import.meta.url))).toBe(true);
  });
  it.each(site.caseStudies.map((c) => c.slug))("%s: the first mistake and the most important gap show without a press; the rest is one press away under a label that names it", (slug) => {
    const html = pages.get(`case-studies/${slug}/index.html`)!;
    const section = (id: string) => new RegExp(`<section[^>]*aria-labelledby="${id}">.*?</section>`, "s").exec(html)![0];
    for (const id of ["story", "ai"]) expect(section(id), id).toMatch(new RegExp(`<details><summary><h2 id="${id}">`));
    for (const id of ["short", "calls", "next"]) expect(section(id), id).not.toContain("<details");
    // These two used to be closed. Now the first of each is in the open, and the rest is folded.
    const cs = site.caseStudies.find((c) => c.slug === slug)!;
    for (const [id, items] of [["learned", cs.learned.map((l) => l.after)], ["proof", cs.proof.gaps]] as const) {
      const [shown, folded] = section(id).split("<details") as [string, string];
      expect(shown, id).toContain(esc(items[0]!));
      for (const later of items.slice(1)) { expect(shown, id).not.toContain(esc(later)); expect(folded, id).toContain(esc(later)); }
    }
    const label = (id: string) => text(/<summary>(.*?)<\/summary>/s.exec(section(id))![1]!);
    expect(label("learned")).toBe(`See ${cs.learned.length - 1} more mistakes`);
    expect(label("proof")).toContain("other known gaps");
    // On a phone the calls after the first wait behind a button. Its script is the only one, and without it every call shows.
    expect(html.match(/<script/g)).toHaveLength(1);
    expect(html).toContain('src="../../assets/unfold.js"');
    expect(section("calls")).toContain(`aria-controls="all-calls">See ${cs.calls.length - 1} more calls</button>`);
  });
  it.each(site.caseStudies.map((c) => c.slug))("%s: says what I decided, what AI drafted and that the app is rule-based, near the top and without a press", (slug) => {
    const top = /<div class="case-top">.*?<section/s.exec(pages.get(`case-studies/${slug}/index.html`)!)![0];
    expect(top).not.toContain("<details");
    expect(text(top)).toContain("I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based");
    expect(text(top).includes("the AI in it is simulated")).toBe(slug === "productfoundry-ai");
    expect(text(top)).not.toMatch(/\b(hour|day|week|month)s?\b/i);
  });
  it("the QueryForge study never says which ad led to a sale, because the data can't show it", () => {
    const [match, total, none] = site.caseStudies[0]!.tryIt.choices;
    expect(match!.answer).toMatch(/match/);
    expect(total!.note).toMatch(/by store.*can't line them up by person/);
    expect(none!.answer).toBe("This data can't tell you.");
  });
  it("the ProductFoundry study and the ad story agree on where the numbers were: in a dashboard", () => {
    const cs = site.caseStudies.find((c) => c.slug === "productfoundry-ai")!;
    expect(cs.short.problem).toContain("How they did was in a dashboard.");
    expect(cs.story[0]).toContain("How each ad did was in a dashboard.");
    expect(pages.get("stories/best-ad/index.html")).toContain("How each one performed was in a dashboard.");
  });
  it("the studies don't say how an employer's systems were set up", () => {
    expect(JSON.stringify(site.caseStudies)).not.toMatch(/two separate systems|our database|I use at work/i);
  });
  it("the ProductFoundry study doesn't list luck as a gap, because the app works it out now", () => {
    expect(JSON.stringify(site.caseStudies.find((c) => c.slug === "productfoundry-ai")!.proof.gaps)).not.toMatch(/luck/i);
  });
  it("the QueryForge and Atlas stories say what kind of problem it was, and tell nothing about one job", () => {
    const [qf, , ca] = site.caseStudies;
    expect(qf!.story[0]).toMatch(/^I've had to report on numbers from sources that don't share a common ID/);
    expect(ca!.story[0]).toMatch(/^I've seen teams whose work nobody could find in one place\./);
    for (const cs of [qf!, ca!]) expect(JSON.stringify([cs.short, cs.story, cs.company, cs.learned])).not.toMatch(/at work|\bour (team|database|main page|confluence)|confluence|first week|months later|new leader/i);
    expect(JSON.stringify(site.caseStudies[0])).toContain("I didn't write any of the queries or the scripts.");
  });
  it("every piece of case-study copy is on its page", () => {
    const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);
    for (const cs of site.caseStudies) for (const s of strings(cs)) expect(pages.get(`case-studies/${cs.slug}/index.html`)!.replace(/<\/?code>/g, ""), s).toContain(esc(s.replace(/^(> |## )|`/g, "")));
  });
  it("uses one name for ProductFoundry on every page", () => {
    for (const [path, html] of entries) expect(html, path).not.toContain("ProductFoundry AI");
  });
  it.each(site.caseStudies.map((c) => c.slug))("%s: has the tags a shared link needs, and an icon", (slug) => {
    const html = pages.get(`case-studies/${slug}/index.html`)!, url = `${SITE_URL}case-studies/${slug}/`;
    const og = (k: string) => new RegExp(`<meta property="og:${k}" content="([^"]+)">`).exec(html)?.[1];
    expect(SITE_URL).toBe("https://jesseliebman.github.io/jesse-liebman-portfolio/");
    expect(html).toContain(`<link rel="canonical" href="${url}">`);
    expect(og("url")).toBe(url);
    expect(og("title")).toBe(/<title>([^<]+)</.exec(html)![1]);
    expect(og("description")).toBe(/<meta name="description" content="([^"]+)"/.exec(html)![1]);
    expect(og("type")).toBe("article");
    expect(og("image")).toBe(`${SITE_URL}assets/share-${slug}.png`);
    expect(og("image:alt")).toBeTruthy();
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(html).toContain('<link rel="icon" href="../../assets/icon.svg" type="image/svg+xml">');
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
    // The message is confirmed. Whether the number was right isn't, so the page says whose number it is.
    expect(all).toContain("The database admin pinged me in a nanosecond: that could cost $2.5 million to run, you need a `LIMIT`. That was the admin's number, and I can't vouch for it.");
    expect(all).toContain("I built it so others could run it, but nobody has tried yet.");
    expect(all).not.toMatch(/\$1\.5 million|15 minutes|anybody could/);
  });
  it("case study numbers match each repo's verification log", () => {
    const qf = text(pages.get("case-studies/queryforge/index.html")!);
    // QueryForge still changes often, so its page says what is tested and gives no count that would go out of date.
    expect(qf).toContain("Every rule it has to follow is written down, numbered and testable.");
    expect(qf).not.toMatch(/\d+ (acceptance criteria|automated|end-to-end)/);
    const pf = text(pages.get("case-studies/productfoundry-ai/index.html")!);
    // The version it links to is the second one, so counts from the first would be read as that one's.
    expect(pf).toContain("has its own tests in a real browser");
    expect(pf).not.toMatch(/\d+ (acceptance criteria|automated|end-to-end)|first version|first-version/i);
    const ca = text(pages.get("case-studies/capability-atlas/index.html")!);
    // Atlas describes the version its button opens. It links to the second version for the two things only that one does,
    // and says it's an earlier version with a different made-up company. The first version stays off the page.
    const atlasLinks = hrefs(pages.get("case-studies/capability-atlas/index.html")!).filter((h) => /\/capability-atlas\/./.test(h) && h.includes("github.io"));
    expect(atlasLinks).toEqual(["https://jesseliebman.github.io/capability-atlas/second-version/#ask/test", "https://jesseliebman.github.io/capability-atlas/second-version/#new-document"]);
    expect(ca).toContain("An earlier version does two things this one doesn&#39;t. It uses a different made-up company");
    expect(ca).toContain("The count at the end has to match what you pressed.");
    expect(ca).not.toMatch(/\d+ (acceptance criteria|automated|end-to-end)|first version|first-version/i);
    // Told as a kind of problem: no employer, no real counts, and no result nobody has seen.
    const atlas = JSON.stringify(site.caseStudies.find((c) => c.slug === "capability-atlas"));
    expect(atlas).not.toMatch(/pillow fort|marigold|slider|goodbye interview|obsidian/i);
    expect(atlas).toContain("because I haven't measured that");
  });
  it("the ProductFoundry study uses the app's verdicts, and its rule is true of the app's own test", () => {
    const cs = site.caseStudies.find((c) => c.slug === "productfoundry-ai")!;
    expect(cs.tryIt.choices.map((c) => c.answer)).toEqual(["Worth testing.", "It falls apart.", "It isn't proven."]);
    const [, before, after] = /"(Save [^"]+)" becomes "([^"]+)"/.exec(cs.calls.find((c) => c.call === "Change one thing in the test.")!.why)!;
    // One word is added and nothing is taken away.
    expect(after!.toLowerCase()).toBe(`you ${before!.toLowerCase()}`);
  });
  it("the real AI test says what was measured, that there were no mistakes, and what it can't tell you", () => {
    const html = pages.get("case-studies/productfoundry-ai/index.html")!, part = /<section[^>]*aria-labelledby="ai-test">.*?<\/section>/s.exec(html)![0];
    expect(part).not.toContain("<details");
    for (const said of ["50 made-up ads", "50 of 50 right on every count", "there isn&#39;t one to show", "8 ads had words cut off, and the rules flagged 4", "as many as 1 in 14 wrong", 'href="https://jesseliebman.github.io/productfoundry-ai/ai-test/"']) expect(part).toContain(said);
  });
  it("never says an AI is only simulated without room for the one real test", () => {
    const home = text(pages.get("index.html")!);
    expect(home).toContain("None calls an AI model while you use it.");
    expect(home).toContain("One test shows a real model's saved answers.");
    expect(home).not.toContain("where one plays a part, it's simulated");
  });
  it("the QueryForge study says what stops a colleague from running the real one, and links to both places the third question lives", () => {
    const cs = site.caseStudies.find((c) => c.slug === "queryforge")!;
    expect(cs.proof.gaps[0]).toContain("A colleague would need access before they could.");
    // It says there is a real one, and not where it's used.
    expect(JSON.stringify(cs)).not.toMatch(/(use|run)s? (it )?at work/i);
    expect(cs.also!.links.map((l) => l.url)).toEqual(["https://jesseliebman.github.io/queryforge/#step=stay", "https://jesseliebman.github.io/queryforge/second-version/"]);
  });
  it.each(site.caseStudies.map((c) => [c.slug, c] as const))("%s: says in one sentence who would own it and what it costs, as an open question until Jesse says", (_slug, cs) => {
    expect(cs.owner).toMatch(/^Who would own this at work, and what it would cost to keep going, is an open question, and .*\.$/);
    expect(cs.owner).not.toMatch(/\. [A-Z]/);
  });
  it("the QueryForge study tells the mistake that taught the app to refuse, in the past tense", () => {
    const qf = text(pages.get("case-studies/queryforge/index.html")!);
    expect(qf).toContain("Right number, wrong question.");
    // That version is gone, so the mistake is told as something that happened, not as something the app does now.
    expect(qf).toContain("An early version was asked for results by country");
  });
  it("the QueryForge case study describes the version it ships with, not the ones it replaced", () => {
    const all = JSON.stringify([site.projects[0], site.caseStudies[0]]);
    expect(all).toContain("Moosetail Media");
    expect(all).not.toMatch(/lumen|retailer|season pass|90 days|trailer/i);
    // The movie is only named as what the pilot replaced.
    expect(all.match(/movie/gi)).toHaveLength(1);
    expect(all).toContain("one to send the partner, with the ad spend left out");
  });
  it("case studies say they are tested in a browser, and where they have not been tested", () => {
    const claims: [string, string][] = [["queryforge", "End-to-end tests use it the way a person would"], ["productfoundry-ai", "has its own tests in a real browser"], ["capability-atlas", "End-to-end tests go through this version"]];
    for (const [slug, claim] of claims) {
      const t = text(pages.get(`case-studies/${slug}/index.html`)!);
      expect(t, slug).toContain(claim);
      expect(t, slug).toContain("Not in Safari itself, and not on a real phone.");
    }
  });
  it("case studies name only the browsers each app's verification log records", () => {
    const t = (slug: string) => text(pages.get(`case-studies/${slug}/index.html`)!);
    expect(t("queryforge")).toContain("This version is tested in Chrome, in Firefox, and in the engine Safari is built on.");
    expect(t("productfoundry-ai")).toContain("This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself");
    expect(t("capability-atlas")).toContain("This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself");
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
    expect(home).toContain("Sr. Technical Product Manager");
    expect(home).not.toContain("AI Product Manager");
  });
});
