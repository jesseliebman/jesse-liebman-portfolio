import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { homePages } from "../src/home.ts";
import { site } from "../src/content.ts";
import { buildPages } from "../src/render.ts";

const pages = homePages();
const home = pages.get("index.html")!;
/** The buttons that unfold something only show on a phone, so they aren't part of what the page says. */
const plain = (h: string) => h.replace(/<button type="button" class="unfold".*?<\/button>/gs, "").replace(/<[^>]+>/g, " ").replace(/&#39;/g, "'").replace(/\s+/g, " ");
const text = plain(home), all = plain([...pages.values()].join(" "));

const section = (id: string) => new RegExp(`<section[^>]* id="${id}".*?</section>`, "s").exec(home)![0];

describe("homepage and work stories", () => {
  it("opens with the headline", () => {
    expect(plain(/<h1>(.*?)<\/h1>/s.exec(home)![1]!).trim()).toBe("I create systems. Then I scale them.");
  });
  it("leads from each story to the next, in the order the homepage shows them", () => {
    // The five that end on the career page are skipped.
    const order = ["best-ad", "four-sites", "budget-tool", "no-onboarding", "five-emails", "no-ai"], list = home.indexOf('id="stories"');
    const at = order.map((s) => home.indexOf(`href="stories/${s}/index.html"`, list));
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    order.slice(1).forEach((next, i) => {
      const from = pages.get(`stories/${order[i]}/index.html`)!, h1 = /<h1[^>]*>(.*?)<\/h1>/s.exec(pages.get(`stories/${next}/index.html`)!)![1]!;
      const label = new RegExp(`href="\\.\\./${next}/index\\.html"[^>]*>(.*?)</a>`, "s").exec(from)?.[1];
      expect(plain(label ?? "").trim()).toBe(`Next: ${plain(h1).trim()}`);
    });
  });
  it("lists only systems that were built under Systems I scaled, and the interview under How I work", () => {
    const under = (id: string) => [...section(id).matchAll(/href="stories\/([^/]+)\//g)].map((m) => m[1]);
    expect(under("stories")).toEqual(["best-ad", "four-sites", "day-one", "eight-ways", "budget-tool", "no-onboarding", "the-line", "expert-voice", "missed-number", "five-emails"]);
    expect(under("how")).toEqual(["no-ai", "how-i-learned"]);
    for (const id of ["stories", "how"]) for (const s of under(id)) expect(pages.get(`stories/${s}/index.html`), s).toMatch(new RegExp(`<nav[^>]*><a href="\\.\\./\\.\\./index\\.html#${id}">`));
  });
  it("names each place in the menu the way the place names itself", () => {
    const menu = [...home.matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[1], m[2]]).filter(([id]) => id !== "main");
    expect(menu).toEqual([["work", "Systems I created"], ["stories", "Systems I scaled"], ["family-quest", "Family Quest"], ["how", "How I work"]]);
    for (const [id, label] of menu) if (id !== "family-quest") expect(section(id!)).toContain(`<h2>${label}</h2>`);
    expect(plain(/<p class="sub">(.*?)<\/p>/s.exec(section("family-quest"))![1]!)).toMatch(/^Family Quest /);
  });
  it("asks a question QueryForge can answer, and shows one real result from each app as text", () => {
    const work = section("work"), t = plain(work);
    expect(work).toContain("<h3>Which stores are people heading to?</h3>");
    expect(work).not.toMatch(/worth paying|which ads/i);
    // A shrunk screenshot can't be read on a card, so there are none.
    expect(work).not.toContain("<img");
    for (const s of ["Clicks for every 1,000 views", "Two stores, two winners", "notes from March", "Coupon test", "Real apps, made-up numbers."]) expect(t).toContain(s);
    // Both halves of each flip show: one ad changes which kind wins, and each store wins one column.
    expect(t).toMatch(/Ads with a deadline the rest Every ad 37 17 Minus one ad 14 17/);
    expect(t).toMatch(/Share of Clicks Pre-orders Cometcart 52% 34% Lanternshop 30% 49%/);
    expect([...work.matchAll(/class="top-one">([^<]+)</g)].map((m) => m[1])).toEqual(["37", "17", "52%", "49%"]);
    // A phone gets each result as one line instead.
    expect([...work.matchAll(/<p class="found">([^<]+)</g)].map((m) => m[1])).toEqual(["One ad made deadlines look good.", "Most clicks didn't mean most orders.", "Messy notes became one clear list."]);
    expect([...work.matchAll(/>Open ([^<]+)</g)].map((m) => m[1])).toEqual(["ProductFoundry", "QueryForge", "Capability Atlas"]);
  });
  it("gives the full title everywhere it names the job", () => {
    for (const [name, html] of homePages()) for (const m of html.matchAll(/(\S+) technical product manager/gi)) expect(m[1]!.replace(/^.*[">]/, ""), name).toBe("Sr.");
  });
  it("loads the font early", () => {
    expect(home).toContain('<link rel="preload" href="assets/overpass.woff2" as="font" type="font/woff2" crossorigin>');
  });
  it("keeps heavy type off the page, so nothing is louder than a heading", () => {
    for (const f of ["home/home.css", "style.css"]) {
      const css = readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8").replace(/@font-face[^}]*}/, "");
      for (const m of css.matchAll(/font-weight: (\d+)/g)) expect(Number(m[1]), f).toBeLessThanOrEqual(700);
    }
  });
  it("knocks out the end of every story's headline, and the words are still one sentence", () => {
    for (const [path, html] of pages) if (path !== "index.html") expect(html, path).toMatch(/<h1>[^<]+ <mark>[^<]+\.<\/mark><\/h1>/);
  });
  it("gives every rule under How I work a plain sentence that says where it came from", () => {
    const rules = [...section("how").matchAll(/<li><h3>(.*?)<\/h3><p>(.*?)<\/p><\/li>/g)];
    expect(rules).toHaveLength(4);
    const learned = pages.get("stories/how-i-learned/index.html")!;
    for (const [, rule] of rules) expect(plain(learned)).toContain(plain(rule!).replace(/\.$/, ""));
  });
  it("shows what came of each system, in plain words, without hedging", () => {
    const t = plain(section("stories"));
    // The first three are close to what the three apps do. The rest go newest first after the next two.
    for (const s of ["2025-26: 15 min an ad to about 2.", "Most weeks, 2 or 3 of 5 sold out.", "How I made data digestible and pretty", "One weekly report, then five hires."]) expect(t).toContain(s);
    // Five show first, and a button opens five more. Every one has the same shape: a kind of company, a drawing, a name and one line.
    expect(section("stories").split('id="rest"').map((h) => h.match(/<li>/g)!.length)).toEqual([5, 5]);
    for (const [li] of section("stories").matchAll(/<li>.*?<\/li>/gs)) expect(li).toMatch(/^<li><p class="where">[^<]+<\/p><svg class="mini .*<\/svg><svg class="shift .*<\/svg><div><h3><a href="[^"]+"><span class="how">How <\/span>[^<]+<\/a><\/h3><p>[^<]+<\/p><\/div><\/li>$/s);
    expect(section("stories")).toContain('aria-controls="rest">Show 5 more stories</button>');
    // Numbers are said plainly, with "about" when they aren't exact.
    expect(all).not.toMatch(/\b(I|my|rough) estimate/i);
    // Each of these lines says only what its story says.
    for (const s of ["My notes, linked from day one.", "Renewals added over $1.5 million.", "It showed what we couldn't staff.", "Search score up 5 points in 30 days.", "It climbed, but not enough."]) expect(t).toContain(s);
  });
  it("draws a before and after for every system, using only what the site already says", () => {
    const rows = [...section("stories").matchAll(/<li>.*?<\/li>/gs)].map((m) => m[0]), pics = rows.map((r) => /<svg class="shift.*?<\/svg>/s.exec(r)?.[0] ?? "");
    expect(pics).toHaveLength(10);
    for (const x of pics) {
      expect(x).toMatch(/role="img" aria-label="[^"]{30,}"/);
      expect(x).not.toContain("<text");
      expect(x).toContain('class="to"');
    }
    const [ads, sites, notes, checks, , heads, deck, score, , email] = pics as [string, string, string, string, string, string, string, string, string, string];
    const side = (x: string) => x.split('<path class="to"');
    for (const half of side(sites)) expect(half.match(/<circle/g)).toHaveLength(20);
    // Six notes on both sides; eight ways to check instead of one; five points added to the same score.
    expect([side(notes)[0]!.match(/<rect/g)!.length, side(notes)[1]!.match(/<circle/g)!.length]).toEqual([6, 6]);
    expect(side(checks).map((h) => h.match(/l5 5 9-10/g)!.length)).toEqual([1, 8]);
    expect(side(score).map((h) => h.match(/<rect/g)!.length)).toEqual([1, 6]);
    expect(side(deck)[1]!.match(/<rect class="sheet"/g)).toHaveLength(2);
    // One scale: 15, then up to 30, then about 2 minutes.
    const w = [...ads.matchAll(/ width="([\d.]+)" height="20"/g)].map((m) => Number(m[1]));
    expect(w).toHaveLength(3);
    const [low, more, now] = w as [number, number, number], minute = low / 15;
    expect((low + more) / minute).toBeCloseTo(30, 0);
    expect(now / minute).toBeCloseTo(2, 1);
    // Three assistants; and of five products, two sold out and a third did some weeks.
    expect(side(heads)[1]!.match(/<rect/g)).toHaveLength(3);
    expect(side(email).map((h) => h.match(/<rect/g)!.length)).toEqual([5, 5]);
    expect(side(email)[1]!.match(/class="(half|sheet)" x/g)).toEqual(['class="half" x', 'class="sheet" x', 'class="sheet" x']);
  });
  it("says enough in each line for somebody who doesn't know the story, using only what the stories say", () => {
    for (const s of ["The head of content asked me daily", "Most who got through it bought", "So the next person could just ask", "I connect numbers, notes and teams", "the next person could ask", "where the team can use them"]) expect(text).not.toContain(s);
    expect(plain(section("how"))).toMatch(/rate our data daily.*Two textbook giants outspent us, so we advertised single books.*Most who finished the trial and the setup became customers.*Write it down before people leave\. At one agency, it left with them\./);
    // The figure is for people who finished both the trial and the setup.
    expect(all).not.toMatch(/finished the (free |software )?trial(?! and the setup)/);
    expect(all).toContain("Only about one in five people finished the free trial and the setup.");
    expect(plain(section("stories"))).toContain("Then I built three AI assistants.");
    expect(all).toContain("On a scale of 1 to 10, how much do you trust this data?");
  });
  it("tells the advice not to use AI right after the line it shows, outside the numbered rules", () => {
    const how = section("how"), proof = /<div class="proof">.*?<\/div>/s.exec(how)?.[0] ?? "";
    expect(proof).toContain('href="stories/no-ai/index.html"');
    expect(plain(proof)).toMatch(/I decide what's worth building\. In an interview, I told a fintech to skip AI and use one form\./);
    expect(how.indexOf(proof)).toBeGreaterThan(how.indexOf("</ol>"));
    expect(how).not.toContain('class="rows"');
    expect(section("stories")).not.toContain("no-ai");
  });
  it("tells the four-site story in full, with the figure before the team", () => {
    const html = pages.get("stories/four-sites/index.html") ?? "", t = plain(html);
    // The figure keeps its dates, and what else helped comes right after it.
    for (const s of ["Good relationships don't tell you what's working.", "Four mattress review sites. About 20 partners. One analyst: me.", "My role was new. They called me the experiment.", "Other teams started asking for my template.", "Memorial Day to Cyber Week about 5x the previous year. In affiliate revenue: what a site earns when a reader clicks through and buys.", "It wasn't only me My part I picked which products we featured, and in what order. My VP signed off. Pandemic More people were shopping online. Google It helped too. It has changed how it ranks reviews since then. Timing I joined partway through, in August.", "5 people I hired and taught SQL 3 months until all five were up and running 1 week or less until my fifth hire presented alone. The first took three to four.", "it didn't break", "The system is finished when somebody else can make it better."]) expect(t).toContain(s);
    // The figure comes first and once.
    expect(t.match(/about 5x the previous year/g)).toHaveLength(1);
    // The homepage card and the story say the figure, and the dates it covers, the same way. The homepage says it once.
    expect(plain(home).match(/About 5x/g)).toHaveLength(1);
    expect(all).not.toMatch(/5\.3|90%|2019's|affiliate revenue, 2020/);
    expect(all).not.toMatch(/[2-9]\d\d%/);
    expect(t.indexOf("about 5x")).toBeLessThan(t.indexOf("people I hired"));
    expect(t.replace("about 5x the previous year", "")).not.toMatch(/\d(\.\d)?x\b|times (more|as)/i);
    // The picture has the same partners on both sides, and no values.
    const [before, after] = [...html.matchAll(/<svg.*?<\/svg>/gs)].map((m) => m[0]);
    for (const side of [before, after]) expect(side?.match(/<circle/g)).toHaveLength(20);
    expect(before!.match(/>\?</g)).toHaveLength(20);
    expect(after).not.toMatch(/<text/);
  });
  it("says what the ad budget tool changed", () => {
    const row = plain(/<li><p class="where">Large consumer brand.*?<\/li>/s.exec(section("stories"))![0]);
    expect(row).toContain("How we shipped an ad budget tool Five of us, one job, six months.");
    expect(row).not.toMatch(/I (built|designed|decided|chose)/);
    const story = plain(pages.get("stories/budget-tool/index.html")!);
    expect(story).toContain("The data scientists and analysts did the math.");
    expect(story).toContain("Six months later, people used it. The marketing team had it in its Monday meetings.");
    expect(story).toContain("Used for Moving money between channels, such as paid social, affiliates and influencers. Checked Every quarter, against the big report. Don't know Which moves happened because of it. I wasn't in those meetings.");
    expect(story).not.toMatch(/I (built|designed|decided|chose)|[%$]|million/i);
    // No name of any kind: the only capitals inside a sentence are "I" and "Monday".
    const body = [...pages.get("stories/budget-tool/index.html")!.matchAll(/<(p|li|h2|b|i|dt|dd)(?: [^>]*)?>(.*?)<\/\1>/gs)].map((m) => plain(m[2]!)).filter((t) => !/^\s*Next:/.test(t));
    expect(body.length).toBeGreaterThan(10);
    expect(body.flatMap((t) => [...t.matchAll(/[a-z,;:] ([A-Z][\w']*)/g)].map((m) => m[1]!)).filter((w) => !["I", "Monday"].includes(w))).toEqual([]);
  });
  it("says how each system was used, and what isn't known", () => {
    expect(plain(pages.get("stories/best-ad/index.html")!)).toContain("until every one was live. I left before I could see how they did.");
    expect(plain(pages.get("stories/no-onboarding/index.html")!)).toContain("I was the only one who used them. When I left, I handed them to my boss.");
    expect(plain(pages.get("stories/budget-tool/index.html")!)).toContain("The marketing team had it in its Monday meetings.");
  });
  it("says how Family Quest is used at home, right under what it does", () => {
    expect(plain(section("family-quest"))).toContain("Family Quest runs our mornings. Each thing to do has its own song. My kids start, so I don't have to ask. No songs on school breaks. The mornings fall apart. That's how I know it works. Jobs earn stars. Stars buy prizes. It does bedtime and cleanup too. It works on Android and iPhone. Who made it Me I chose what it does. My kids They picked the songs, characters and backgrounds. AI It built the code.");
  });
  it("says the numbers are made up before the first one shows, and says what the clothing email's five were", () => {
    const work = section("work");
    expect(work.match(/made-up numbers/g)).toHaveLength(1);
    expect(work.indexOf("Real apps, made-up numbers.")).toBeLessThan(work.indexOf("<ul"));
    expect(plain(section("stories"))).toContain("How we sold what wasn't selling Most weeks, 2 or 3 of 5 sold out.");
  });
  it("doesn't say the same thing twice on one story page", () => {
    expect(plain(pages.get("stories/best-ad/index.html")!).match(/15 to 30 minutes/g)).toHaveLength(1);
    expect(plain(/<main.*<\/main>/s.exec(pages.get("stories/no-onboarding/index.html")!)![0]).match(/somebody leaves/gi)).toHaveLength(1);
  });
  it("says the kids refused nothing in Family Quest, and why", () => {
    expect(plain(pages.get("stories/family-quest/index.html")!)).toContain("There was nothing my kids refused to use, because they helped design it. They picked the song for each job, their characters and their backgrounds. Now they check each other's progress and say how proud they are.");
  });
  it("lists the jobs on the career page, and links to it from the hero", () => {
    const career = pages.get("career/index.html")!, hero = /<section class="hero">.*?<\/section>/s.exec(home)![0];
    expect(hero).toContain('href="career/index.html">My career</a>');
    const jobs = [...career.matchAll(/<li(?: class="today")?><div class="where">.*?<\/li>/gs)].map((m) => m[0]);
    expect(jobs.map((j) => plain(/<h2>(.*?)<\/h2>/.exec(j)![1]!).trim())).toEqual(["Sr. Technical Product Manager", "Channel Manager", "Data Science Program Manager", "Data Science Program Manager", "Technical Marketing Manager", "Director of Marketing", "Director, eCommerce, Revenue &amp; Marketing Operations", "Business Operations Associate / Digital Marketing Manager"]);
    // The current job is the first with a formal product title, so it is the only one marked.
    expect(jobs.map((j) => j.includes("Product job"))).toEqual([true, false, false, false, false, false, false, false]);
    expect(plain(jobs[0]!)).toContain("My first job with product in the title.");
    expect(plain(jobs[2]!)).toContain("I moved tracking for five programs out of spreadsheets, so the team could see its capacity.");
    expect(plain(jobs[5]!)).toContain("We were a team of five across nine marketing channels. In 60 days, we helped bring revenue to 2.5x where it started.");
    expect(plain(jobs[7]!)).toContain("As interim general manager, I decided what readers saw, in what order, and when it was refreshed.");
    // Every job has the same shape: years, kind of company, title, one line, and one link to its own story.
    for (const j of jobs) { expect(j.match(/<a /g)).toHaveLength(1); expect(j.match(/<p[ >]/g)).toHaveLength(4); }
    expect(jobs.map((j) => /href="\.\.\/stories\/([^/]+)\/index\.html"/.exec(j)?.[1])).toEqual(["day-one", "best-ad", "the-line", "budget-tool", "eight-ways", "expert-voice", "four-sites", "missed-number"]);
    // The years stay whole for a wider screen and a screen reader. A phone shows the first one.
    expect(jobs.map((j) => plain(/<p class="when">(.*?)<\/p>/.exec(j)![1]!).trim().replace(/ +/g, " "))).toEqual(["2026 to now", "2025 to 2026", "2024 to 2025", "2023 to 2024", "2022 to 2023", "2022", "2020 to 2022", "2017 to 2020"]);
    expect(plain(/<ul class="taught">(.*?)<\/ul>/s.exec(career)![1]!)).toMatch(/Marketing and analytics taught me to ask how far to trust a number\.\s*Program work taught me to keep a team on one job until it's done\.\s*In product I use both to decide what's worth building\./);
    expect(career).toContain('href="../index.html#stories">See the systems I scaled</a>');
    // Results are told in the stories.
    expect(plain(/<main.*<\/main>/s.exec(career)![0])).not.toMatch(/[%$]|million|\bx\b/i);
  });
  it("lists the three talks, a recording and a way to book, and links to them from the hero", () => {
    const html = pages.get("speaking/index.html")!, t = plain(html), hero = /<section class="hero">.*?<\/section>/s.exec(home)![0];
    expect(hero).toContain('href="speaking/index.html">Speaking</a>');
    expect([...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1])).toEqual(["Nobody told me why", "What you build takes after you", "Who makes the call?", "See me speak", "I've trained referees in person", "About me", "Book me"]);
    for (const s of ["Three new talks for 2027.", "26 years of basketball, 17 of them at the college level."]) expect(t).toContain(s);
    expect(html).toContain('href="https://www.youtube.com/watch?v=awaDI78wwHg&amp;t=2284s" rel="noopener noreferrer">Play the minute</a>');
    expect(html).toContain('href="https://www.linkedin.com/in/jesseliebman" rel="noopener noreferrer">Message me on LinkedIn</a>');
    // The words in the recording are in the page too.
    expect(html).toContain("<summary>What I say in that minute</summary><p>When plays blow up");
    expect(html).not.toMatch(/mailto:|tel:|<form|<iframe/);
  });
  it("tells the five stories behind the career page, limits included", () => {
    const said: Record<string, string[]> = {
      "day-one": ["I put every meeting note and document I could into one place, starting on day one.", "I gave it to them, but I don't know if they use it.", "I haven't measured whether this gets somebody up to speed faster."],
      "the-line": ["Every item was critical, so nothing could come off the list.", "They got a yes, and the project moved up.", "The new count didn't create those sales. It changed how we estimated them."],
      "eight-ways": ["We like the pitch, we like the people, but we don't believe the numbers.", "Another person and I brought in eight outside companies", "In one quarter, clients who renewed with us added more than $1.5 million to their budgets."],
      "expert-voice": ["I hired people with PhDs, and they wrote the articles.", "In 30 days, our domain authority went up 5 points", "In 60 days, the team helped bring revenue to 2.5x where it started. We were working across nine channels, and I don't know how much of it came from search."],
      "missed-number": ["The team got its energy back, and the numbers finally started climbing.", "We were nowhere near it, and I didn't know what it was."],
    };
    for (const [slug, lines] of Object.entries(said)) {
      const html = pages.get(`stories/${slug}/index.html`)!, t = plain(html);
      for (const s of lines) expect(t, slug).toContain(s);
      // No name of any kind: these are the only words with a capital inside a sentence.
      const body = [...html.matchAll(/<(p|li|h1|h2|b|dt|dd)(?: [^>]*)?>(.*?)<\/\1>/gs)].map((m) => plain(m[2]!));
      expect(body.flatMap((x) => [...x.matchAll(/[a-z,;:"] ([A-Z][\w']*)/g)].map((m) => m[1]!)).filter((w) => !["I", "AI", "PhDs", "Google's"].includes(w)), slug).toEqual([]);
    }
  });
  it("calls each story by one name everywhere, and each company one kind of company", () => {
    const career = pages.get("career/index.html")!, short = (h: string) => plain(h).trim().replace(/\.$/, "").replace(/ +/g, " ");
    const links = (h: string) => [...h.matchAll(/href="(?:\.\.\/)?stories\/([^/]+)\/index\.html">(?:<span class="how">)?([^<]+(?:<\/span>[^<]+)?)</g)].map(([all, slug, name]) => [all, slug, plain(name!).replace(/ +/g, " ")] as const);
    for (const [, slug, name] of [...links(section("stories")), ...links(career)]) {
      const html = pages.get(`stories/${slug}/index.html`)!;
      expect(short(/<h1>(.*?)<\/h1>/s.exec(html)![1]!), slug).toBe(name);
      expect(html).toContain(`<title>${name} · Jesse Liebman</title>`);
    }
    const kinds = (h: string, c: string) => new Map([...h.matchAll(new RegExp(`class="${c}">([^<]+)<.*?stories/([^/]+)/`, "gs"))].map((m) => [m[2], m[1]]));
    const there = kinds(career, "kind");
    for (const [slug, kind] of kinds(section("stories"), "where")) if (there.has(slug)) expect(kind, slug).toBe(there.get(slug));
    // A multiple is written the same way on every page.
    expect(all).not.toMatch(/\d(\.\d)? times (where|the|more|as)/);
  });
  it("says something about Nana's phone that is true on every day of the week", () => {
    const tour = pages.get("stories/family-quest/index.html");
    expect(tour).toContain("Nana can look at everything. She can only check things off on her shift days.");
    expect(tour).not.toContain("Nana sees her shift");
  });
  it("opens with the strongest proof, and says what else was going on", () => {
    const hero = /<section class="hero">.*?<\/section>/s.exec(home)![0], t = plain(hero);
    expect(t).toMatch(/Sr\. Technical Product Manager Data (?:&amp;|&) AI Tools I turn scattered numbers and notes into something you can use\./);
    // The picture does the work, so the words stay few. What else was going on stays right under the number: pandemic shopping and Google both helped.
    expect(t).toMatch(/Mattress affiliate revenue Memorial Day to Cyber Week, 2020 About 5x the previous year\. Pandemic shopping \+ Google tailwinds I joined partway through, in August\. See the system I built $/);
    // One square for the year before, then five.
    expect(hero.match(/<i><\/i>/g)).toHaveLength(6);
    expect(readFileSync(new URL("../src/home/home.css", import.meta.url), "utf8")).toContain("grid-template-columns: repeat(5, var(--s))");
    const story = plain(pages.get("stories/four-sites/index.html")!);
    for (const said of ["One analyst: me.", "one weekly report", "I joined partway through, in August.", "Memorial Day to Cyber Week", "people I hired", "it didn't break"]) expect(story).toContain(said);
    expect(hero).toContain('href="stories/four-sites/index.html">See the system I built</a>');
  });
  it("shows the 21 days to 3 under How I work, as where it started", () => {
    expect(home.match(/id="report"/g)).toHaveLength(1);
    expect(plain(section("how"))).toMatch(/^ How I work Where it started, 2008: client reports Before: 21 days\. After: 3 days\./);
    expect(section("how").match(/<i><\/i>/g)).toHaveLength(21);
  });
  it("says when the contact button opens LinkedIn", () => {
    for (const m of home.matchAll(/<a [^>]*href="https:\/\/www\.linkedin\.com[^>]*>([^<]+)</g)) expect(m[1]).toContain("LinkedIn");
    expect(home).not.toMatch(/mailto:|tel:|<form/);
  });
  it.each([...pages])("%s has its share tags, its own address and an icon", (path, html) => {
    const base = "https://jesseliebman.github.io/jesse-liebman-portfolio/", url = base + path.replace(/index\.html$/, "");
    const meta = (k: string) => new RegExp(`<meta (?:property|name)="${k}" content="([^"]+)">`).exec(html)?.[1];
    expect(html).toContain(`<link rel="canonical" href="${url}">`);
    expect(html).toContain(`<link rel="icon" href="${"../".repeat(path.split("/").length - 1)}assets/icon.svg" type="image/svg+xml">`);
    expect(meta("og:url")).toBe(url);
    expect(meta("og:title")).toBe(/<title>(.*?)<\/title>/.exec(html)![1]);
    expect(meta("og:description")).toBe(meta("description"));
    expect(meta("og:type")).toBe(path === "index.html" ? "website" : "article");
    expect(meta("og:image")).toBe(`${base}assets/share-home.png`);
    expect(meta("og:image:alt")).toBeTruthy();
    expect(meta("twitter:card")).toBe("summary_large_image");
  });
  it("links every story, and opens every app and its case study", () => {
    // Every story is on the homepage. Five also belong to the career page: they open from the button. The link at the top goes to the homepage list, and the button at the end goes to the career page.
    const career = pages.get("career/index.html")!, fromCareer = ["day-one", "the-line", "eight-ways", "expert-voice", "missed-number"].map((s) => `stories/${s}/index.html`);
    for (const p of pages.keys()) if (p !== "index.html") expect(home).toContain(`href="${p}"`);
    for (const p of fromCareer) { expect(career).toContain(`href="../${p}"`); expect(pages.get(p)!.match(/class="btn" href="\.\.\/\.\.\/career\/index\.html"/g)).toHaveLength(1); }
    for (const s of ["queryforge", "productfoundry-ai", "capability-atlas"]) {
      expect(home).toContain(`href="https://jesseliebman.github.io/${s}/"`);
      expect(home).toContain(`href="case-studies/${s}/index.html"`);
    }
    // Somebody with a test of their own can get to that page in one press.
    expect(home).toContain('href="https://jesseliebman.github.io/productfoundry-ai/your-test/" rel="noopener noreferrer">Check your own ad</a>');
  });
  it("states career facts word for word", () => {
    for (const s of ["Before: 21 days.", "After: 3 days.", "Five of us, one job, six months."]) expect(text).toContain(s);
    for (const s of ["Only about one in five people finished the free trial and the setup. Of those, more than nine in ten became customers.", "I refereed basketball for 26 years, 17 of them at the college level"]) expect(all).toContain(s);
    expect(all).toContain("How long one ad took By hand 15 to 30 minutes With the system About two, plus my check I looked at every result myself. When it got the kind of ad wrong, I gave it more context until it recognized them.");
    expect(all).toContain("It took me three months to piece it together.");
  });
  it("stays short: one idea a section, and the longer stories one press away", () => {
    // The three app results stand in for pictures, so they aren't counted.
    // The five stories behind the button aren't counted, because they don't show until somebody asks for them.
    const words = plain(/<main.*<\/main>/s.exec(home)![0].replace(/<ul class="rows" id="rest">.*?<\/ul>/s, "").replace(/<(div|dl) class="shows">.*?<\/\1><\/li>/gs, "")).trim().split(" ").length;
    expect(words).toBeLessThanOrEqual(461);
    expect(home.match(/<section/g)!.length).toBeLessThanOrEqual(5);
  });
  it("links the Family Quest demo", () => {
    // The homepage has one way in, the guided one. The demo alone doesn't say what to press.
    expect(home).not.toContain("familia-quest-demo");
    expect(pages.get("stories/family-quest/index.html")).toContain('href="https://familia-quest-demo.web.app"');
    expect([...pages.values()].join()).not.toMatch(/github\.com\/jesseliebman\/[^"]*(quest|familia)/i);
  });
  it("is ready to be found, holds nothing left over from the preview, and loads nothing from another host", () => {
    const src = [...pages.values()].join() + ["home.css", "home.js", "tour.js", "unfold.js", "clip.js"].map((f) => readFileSync(new URL(`../src/home/${f}`, import.meta.url), "utf8")).join();
    // "Stop preview" is a button in the Family Quest demo.
    expect(src.replaceAll("<b>Stop preview</b>", "")).not.toMatch(/noindex|preview|data-open|base64/i);
    expect(src).not.toMatch(/(src|url)\s*[=(]\s*["']?https?:|fetch\(|localStorage|innerHTML/);
  });
});

it("puts the words in every screenshot in the page too", () => {
  for (const [path, html] of [...pages, ...buildPages(site)].filter(([p]) => /^(case-studies|stories)\//.test(p)))
    expect(html.match(/<summary>What the picture says<\/summary>(<div class="inside">)?<p>/g)?.length ?? 0, path).toBe(html.match(/<img /g)?.length ?? 0);
});
