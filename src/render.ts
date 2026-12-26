import type { CaseStudy, Choice, Project, ProjectStatus, Site } from "./content.ts";

/** Escapes text for HTML text and attribute contexts. All content passes through this. */
export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Only http(s) URLs may become links. Anything else is dropped. */
export function safeUrl(u: string): string | null {
  try {
    const p = new URL(u);
    return p.protocol === "https:" || p.protocol === "http:" ? p.href : null;
  } catch {
    return null;
  }
}

const STATUS: Record<ProjectStatus, { label: string; cls: string }> = {
  "mvp-built": { label: "Live", cls: "ok" },
  "in-progress": { label: "In progress", cls: "wip" },
  planned: { label: "Planned", cls: "plan" },
};

const ext = (url: string, label: string) => {
  const u = safeUrl(url);
  return u ? `<a href="${esc(u)}" rel="noopener noreferrer" target="_blank">${esc(label)}<span class="sr"> (opens in a new tab)</span></a>` : "";
};
/** Apps, their code and earlier versions open in the same tab, as they do from the homepage, so Back works. */
const out = (url: string, label: string, cls = "") => {
  const u = safeUrl(url);
  return u ? `<a${cls && ` class="${cls}"`} href="${esc(u)}" rel="noopener noreferrer">${esc(label)}</a>` : "";
};
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
/** A story paragraph that starts with "> " is the line to remember, "## " is a small heading, and `backticks` are code. */
const told = (items: string[]) => items.map((p) => { if (p.startsWith("## ")) return `<h3>${esc(p.slice(3))}</h3>`; const pull = p.startsWith("> "); return `<p${pull ? ' class="pull"' : ""}>${esc(pull ? p.slice(2) : p).replace(/`([^`]+)`/g, "<code>$1</code>")}</p>`; }).join("");
/** The last sentence or words of a headline are knocked out of a block of the project's colour. */
const knockout = (cs: CaseStudy) => esc(cs.headline).replace(esc(cs.payoff), (s) => `<mark>${s}</mark>`);
const paras = (items: string[]) => items.map((p) => `<p>${esc(p)}</p>`).join("");

/** Where the site is served. Share tags need whole addresses. */
export const SITE_URL = "https://jesseliebman.github.io/jesse-liebman-portfolio/";
/** What a shared link shows. `image` is a file in assets/, 1200x630. */
interface Share { path: string; image: string; alt: string }

const shareTags = (o: { title: string; description: string; share: Share }) => {
  const url = esc(SITE_URL + o.share.path), og = (k: string, v: string) => `<meta property="og:${k}" content="${v}">`;
  return [
    `<link rel="canonical" href="${url}">`,
    og("title", esc(o.title)), og("description", esc(o.description)), og("type", "article"), og("url", url),
    og("image", esc(`${SITE_URL}assets/${o.share.image}`)), og("image:width", "1200"), og("image:height", "630"), og("image:alt", esc(o.share.alt)),
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join("\n");
};

const NAV: [string, string][] = [["work", "Systems I created"], ["stories", "Systems I scaled"], ["family-quest", "Family Quest"], ["how", "How I work"]];

function layout(site: Site, o: { title: string; description: string; root: string; body: string; share?: Share; script?: string }): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<link rel="icon" href="${o.root}assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${o.root}assets/style.css">${o.share ? `\n${shareTags({ ...o, share: o.share })}` : ""}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="${o.root}index.html">${esc(site.name)}</a>
<nav aria-label="Primary">${o.root ? NAV.map(([id, label]) => `<a href="${o.root}index.html#${id}">${label}</a>`).join("") : `<a href="index.html#projects">Projects</a><a href="index.html#approach">Approach</a><a href="index.html#links">Links</a>`}</nav>
</div></header>
<main id="main">
${o.body}
</main>
<footer><div class="wrap"><p>${esc(site.dataNote)}</p></div></footer>${o.script ? `\n<script type="module" src="${o.root}assets/${o.script}"></script>` : ""}
</body>
</html>
`;
}

function projectCard(p: Project, root: string): string {
  const st = STATUS[p.status];
  const actions: string[] = [];
  if (p.caseStudy) actions.push(`<a class="btn" href="${root}case-studies/${esc(p.slug)}/index.html">Read the case study</a>`);
  if (p.demoUrl) actions.push(ext(p.demoUrl, "Live demo").replace("<a ", '<a class="btn" '));
  else if (p.status !== "planned") actions.push(`<span class="muted">Live demo: coming soon</span>`);
  const repo = ext(p.repoUrl, "Source on GitHub");
  if (repo) actions.push(repo);
  return `<article class="card" style="--accent:${esc(p.accent)}">
<div class="card-head"><h3>${esc(p.name)}</h3><span class="status ${st.cls}">${st.label}</span></div>
<p class="tag">${esc(p.tagline)}</p>
<p>${esc(p.summary)}</p>
<p class="proves"><strong>Demonstrates:</strong> ${esc(p.proves)}</p>
<div class="actions">${actions.join("")}</div>
</article>`;
}

export function renderHome(site: Site): string {
  const root = "";
  const body = `<section class="hero"><div class="wrap">
<p class="eyebrow">${esc(site.title)}</p>
<h1>${esc(site.name)}</h1>
<p class="lede">${esc(site.thesis)}</p>
<p><a class="btn" href="#projects">See the projects</a></p>
</div></section>
<section class="wrap" aria-labelledby="intro-h"><h2 id="intro-h">Introduction</h2>${paras(site.intro)}</section>
<section class="wrap" id="pillars" aria-labelledby="pillars-h"><h2 id="pillars-h">What I bring</h2>
<div class="grid three">${site.pillars.map((p) => `<div class="plain"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>`).join("")}</div></section>
<section class="wrap" id="projects" aria-labelledby="projects-h"><h2 id="projects-h">Projects</h2>
<p class="muted">Three independent applications, each with a fictional scenario and synthetic data. Every one is a working demo with a case study that lists what was and was not verified.</p>
<div class="grid">${site.projects.map((p) => projectCard(p, root)).join("\n")}</div></section>
<section class="wrap" id="approach" aria-labelledby="approach-h"><h2 id="approach-h">How I work</h2>
<div class="grid three">${site.principles.map((p) => `<div class="plain"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>`).join("")}</div></section>
<section class="wrap" id="links" aria-labelledby="links-h"><h2 id="links-h">Links</h2>
<ul class="links">${site.links.map((l) => `<li>${ext(l.url, l.label)}</li>`).filter((s) => s !== "<li></li>").join("")}</ul></section>`;
  return layout(site, { title: `${site.name} · ${site.title}`, description: site.description, root, body });
}

const tens = (t: { label: string; n: number }) =>
  `<div class="ten"><p><b>${esc(t.label)}</b> ${t.n} of 10</p><div class="dots" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => (i < t.n ? '<i class="on"></i>' : "<i></i>")).join("")}</div></div>`;

/** Native disclosure elements sharing a name: opening one closes the others, by mouse or keyboard, with no script. */
const choice = (c: Choice, i: number) => `<details name="try"${i === 0 ? " open" : ""}><summary>${esc(c.label)}</summary>
<div class="result"><p class="answer">${esc(c.answer)}</p>${(c.tens ?? []).map(tens).join("")}${c.seen ? `<p class="seen">${esc(c.seen)}</p>` : ""}<p>${esc(c.note)}</p>${c.then ? `<p class="seen">${esc(c.then)}</p>` : ""}</div></details>`;

export function renderCaseStudy(site: Site, cs: CaseStudy): string {
  const root = "../../";
  const project = site.projects.find((p) => p.slug === cs.slug);
  const at = site.caseStudies.findIndex((c) => c.slug === cs.slug);
  const following = site.caseStudies[(at + 1) % site.caseStudies.length] ?? cs;
  const demo = project?.demoUrl ? out(project.demoUrl, cs.demoLabel, "btn") : `<span>Live demo: coming soon</span>`;
  const repo = project ? out(project.repoUrl, "See the code") : "";
  const section = (id: string, title: string, inner: string, cls = "") => `<section class="${cls}" aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(title)}</h2>${inner}</div></section>`;
  /** Closed until somebody wants it. The label is the heading, so a link to it always lands on something visible. */
  const fold = (id: string, title: string, inner: string, cls = "") => `<section class="fold ${cls}" aria-labelledby="${id}"><div class="wrap"><details><summary><h2 id="${id}">${esc(title)}</h2></summary><div class="inside">${inner}</div></details></div></section>`;
  /** The first one is open, and the rest are one press away. */
  const rest = (label: string, inner: string) => `<details class="look"><summary>${esc(label)}</summary><div class="inside">${inner}</div></details>`;
  /** Only a phone shows this button. A laptop, or a browser without the script, shows what it opens. */
  const unfold = (id: string, label: string) => `<button type="button" class="unfold" aria-expanded="false" aria-controls="${id}">${esc(label)}</button>`;
  const wrong = (l: CaseStudy["learned"][number]) => `<li><div><b>First</b><h3>${esc(l.before)}</h3></div><div class="now"><b>What happened</b><p>${esc(l.after)}</p></div></li>`;
  const [firstWrong, ...otherWrong] = cs.learned, [mainGap, ...otherGaps] = cs.proof.gaps;
  const also = cs.also ? `<div class="also-try"><p>${esc(cs.also.intro)}</p><p class="actions">${cs.also.links.map((l) => out(l.url, l.label)).join("")}</p></div>` : "";
  const aiTest = cs.aiTest ? section("ai-test", cs.aiTest.title, `<div class="brief"><div><h3>What was measured</h3><p>${esc(cs.aiTest.measured)}</p></div><div class="did"><h3>The result</h3><p>${esc(cs.aiTest.result)}</p></div><div class="so"><h3>The mistakes</h3><p>${esc(cs.aiTest.mistake)}</p></div></div><p class="limit">${esc(cs.aiTest.limit)}</p><p class="actions">${out(cs.aiTest.url, cs.aiTest.label)}</p>`) : "";
  const stands = `${esc(cs.status)}${cs.earlier ? ` ${out(cs.earlier.url, cs.earlier.text)}` : ""}`;
  const body = `<article class="case" style="--accent:${esc(project?.accent ?? "#0a47ad")}">
<div class="case-top"><div class="wrap">
<p class="name">${esc(cs.title)}</p>
<h1>${knockout(cs)}</h1>
<p class="lede">${esc(cs.oneLiner)}</p>
<p class="part">${esc(cs.role)}</p>
<p class="actions">${demo}${repo}</p>
</div></div>
${section("short", "The short version", `<div class="brief"><div><h3>The problem</h3><p>${esc(cs.short.problem)}</p></div><div class="did"><h3>What I did</h3><p>${esc(cs.short.did)}</p></div><div class="so"><h3>So what?</h3><p>${esc(cs.short.soWhat)}</p></div></div>`)}
${fold("story", "Where this comes from", `<div class="story">${told(cs.story)}</div>`, "bone")}
${section("try", cs.tryIt.title, `<p class="lede">${esc(cs.tryIt.intro)}</p><div class="try">${cs.tryIt.choices.map(choice).join("")}</div><p class="made-up">The example and everything in it are made up.</p><details class="look"><summary>See what the app looks like</summary><figure><img src="${root}assets/${esc(cs.picture.file)}" alt="${esc(cs.picture.alt)}" width="1200" height="750" loading="lazy"><figcaption>${esc(cs.picture.caption)}</figcaption></figure></details>${also}`)}
${section("calls", "The calls I made", `<ul class="calls tuck-rest" id="all-calls">${cs.calls.map((c) => `<li><h3>${esc(c.call)}</h3><p>${esc(c.why)}</p><dl class="trade"><div><dt>Instead of</dt><dd>${esc(c.passed)}</dd></div><div><dt>What it cost</dt><dd>${esc(c.cost)}</dd></div></dl></li>`).join("")}</ul>${unfold("all-calls", `See ${cs.calls.length - 1} more calls`)}`, "bone")}
${aiTest}${section("learned", "What I got wrong first", `<ol class="learned">${firstWrong ? wrong(firstWrong) : ""}</ol>${rest(`See ${otherWrong.length} more mistakes`, `<ol class="learned" start="2">${otherWrong.map(wrong).join("")}</ol>`)}`)}
${fold("ai", "Where AI helped, and where it stopped", `<div class="grid three"><div><h3>What it did</h3><p>${esc(cs.ai.helped)}</p></div><div><h3>What I kept</h3><p>${esc(cs.ai.kept)}</p></div><div><h3>What's in the app</h3><p>${esc(cs.ai.inside)}</p></div></div>`)}
${section("proof", "How I know it works", `<p class="lede">${esc(cs.proof.plain)}</p><div class="gap"><h3>The most important known gap</h3><p>${esc(mainGap ?? "")}</p></div>${rest("What was tested, and the other known gaps", `<div class="two"><div><h3>What was tested</h3>${list(cs.proof.facts)}</div><div><h3>Other known gaps</h3>${list(otherGaps)}</div></div>
<dl class="meta"><div><dt>The company</dt><dd>${esc(cs.company)}</dd></div><div><dt>Where it stands</dt><dd>${stands}</dd></div></dl>`)}`, "bone")}
${section("next", "What I'd do next", `<p class="lede">${esc(cs.next)}</p><p class="owner">${esc(cs.owner)}</p><p class="actions"><a class="btn" href="${root}case-studies/${esc(following.slug)}/index.html">Next: ${esc(following.title)}</a><a href="${root}index.html#work">All the systems I created</a></p>`)}
</article>`;
  return layout(site, { title: `${cs.title} case study · ${site.name}`, description: cs.oneLiner, root, body, script: "unfold.js",
    share: { path: `case-studies/${cs.slug}/`, image: `share-${cs.slug}.png`, alt: `${cs.title}, a case study by ${site.name}: ${cs.headline}` } });
}

/** Pure: returns every output file as path -> contents. The build script only writes this to disk. */
export function buildPages(site: Site): Map<string, string> {
  const pages = new Map<string, string>();
  pages.set("index.html", renderHome(site));
  for (const cs of site.caseStudies) pages.set(`case-studies/${cs.slug}/index.html`, renderCaseStudy(site, cs));
  return pages;
}
