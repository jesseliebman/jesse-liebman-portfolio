import type { Point, CaseStudy, Choice, Project, ProjectStatus, Site } from "./content.ts";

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
/** Apps and their code open in the same tab, as they do from the homepage, so Back works. */
const out = (url: string, label: string, cls = "") => {
  const u = safeUrl(url);
  return u ? `<a${cls && ` class="${cls}"`} href="${esc(u)}" rel="noopener noreferrer">${esc(label)}</a>` : "";
};
/** A name and what there is to say about it. A phone puts the name on the left. */
const named = (name: string, text: string, cls = "") => `<div${cls && ` class="${cls}"`}><h3>${esc(name)}</h3><p>${esc(text)}</p></div>`;
const points = (items: Point[]) => `<ul>${items.map((i) => `<li><b>${esc(i.name)}</b> <span>${esc(i.detail)}</span></li>`).join("")}</ul>`;
/** A story paragraph that starts with "> " is the line to remember, "## " is a small heading, "- Name: words" is a row in a list, and `backticks` are code. */
const told = (items: string[]) => items.map((p) => {
  if (p.startsWith("## ")) return `<h3>${esc(p.slice(3))}</h3>`;
  const row = /^- (.+?): (.+)$/.exec(p);
  if (row) return `<dl class="labs"><div><dt>${esc(row[1]!)}</dt><dd>${esc(row[2]!)}</dd></div></dl>`;
  const pull = p.startsWith("> ");
  return `<p${pull ? ' class="pull"' : ""}>${esc(pull ? p.slice(2) : p).replace(/`([^`]+)`/g, "<code>$1</code>")}</p>`;
}).join("").replaceAll('</dl><dl class="labs">', "");
/** The last sentence or words of a headline are knocked out of a block of the project's colour. */
/** Two short sentences before the payoff each keep to a line of their own on a phone, so neither breaks in the middle. */
const whole = (said: string) => { const all = said.trim().split(/(?<=\.) /); return all.length > 1 ? all.map((s) => s.replaceAll(" ", "\u00a0")).join(" ") : all[0]!; };
const knockout = (cs: CaseStudy) => `${whole(esc(cs.headline).replace(esc(cs.payoff), ""))} <mark>${esc(cs.payoff)}</mark>`;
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
<footer><div class="wrap">${points(site.dataNote).replace("<ul>", `<ul class="fine">`)}</div></footer>${o.script ? `\n<script type="module" src="${o.root}assets/${o.script}"></script>` : ""}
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
  const also = cs.also ? `<div class="also-try"><p>${esc(cs.also.intro)}</p><p class="actions">${cs.also.links.map((l) => out(l.url, l.label)).join("")}</p></div>` : "";
  const aiTest = cs.aiTest ? section("ai-test", cs.aiTest.title, `<div class="brief">${named("What was measured", cs.aiTest.measured)}${named("The result", cs.aiTest.result, "did result-band").replace(/<p>(\d+ of \d+)/, "<p><b>$1</b>")}${named("The mistakes", cs.aiTest.mistake, "so")}</div><p class="limit">${esc(cs.aiTest.limit)}</p><p class="actions">${out(cs.aiTest.url, cs.aiTest.label)}</p>`) : "";
  const stands = esc(cs.status);
  const body = `<article class="case" style="--accent:${esc(project?.accent ?? "#0a47ad")}">
<div class="case-top"><div class="wrap">
<p class="name">${esc(cs.title)}</p>
<h1>${knockout(cs)}</h1>
<p class="lede">${esc(cs.oneLiner)}</p>
<p class="part">${esc(cs.role)}</p>
<p class="actions">${demo}${repo}</p>
</div></div>
${section("short", "The short version", `<div class="brief">${named("The problem", cs.short.problem)}${named("What I did", cs.short.did, "did")}${named("So what?", cs.short.soWhat, "so payoff")}</div>`)}
${fold("story", "Where this comes from", `<div class="story">${told(cs.story)}</div>`, "bone")}
${section("try", cs.tryIt.title, `<p class="lede">${esc(cs.tryIt.intro)}</p><div class="try">${cs.tryIt.choices.map(choice).join("")}</div><p class="made-up">Everything in this example is made up.</p><details class="look"><summary>See what the app looks like</summary><figure><img src="${root}assets/${esc(cs.picture.file)}" alt="${esc(cs.picture.alt)}" width="1200" height="750" loading="lazy"><figcaption>${esc(cs.picture.caption)}</figcaption></figure>${rest("What the picture says", cs.picture.words.map((w) => `<p>${esc(w)}</p>`).join(""))}</details>${also}`)}
${section("calls", "The calls I made", `<ul class="calls tuck-rest" id="all-calls">${cs.calls.map((c) => `<li><h3>${esc(c.call)}</h3><p>${esc(c.why)}</p><dl class="trade"><div><dt>Instead of</dt><dd>${esc(c.passed)}</dd></div><div><dt>What it cost</dt><dd>${esc(c.cost)}</dd></div></dl></li>`).join("")}</ul>${unfold("all-calls", `See ${cs.calls.length - 1} more calls`)}`, "bone")}
${aiTest}
${fold("ai", "What AI did, and what I kept", `<div class="grid three">${named("What it did", cs.ai.helped)}${named("What I kept", cs.ai.kept)}${named("What's in the app", cs.ai.inside)}</div>`)}
${section("proof", "How I know it works", `<p class="lede">${esc(cs.proof.plain)}</p><div class="gap"><h3>The biggest known gap</h3><p>${esc(cs.proof.gap)}</p></div>${rest("What was tested, and other gaps", `<div class="two"><div><h3>What was tested</h3>${points(cs.proof.facts)}</div><div><h3>Other known gaps</h3>${points(cs.proof.gaps)}</div></div>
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
