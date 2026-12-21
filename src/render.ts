import type { CaseStudy, Project, ProjectStatus, Site } from "./content.ts";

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
  "mvp-built": { label: "MVP built", cls: "ok" },
  "in-progress": { label: "In progress", cls: "wip" },
  planned: { label: "Planned", cls: "plan" },
};

const ext = (url: string, label: string) => {
  const u = safeUrl(url);
  return u ? `<a href="${esc(u)}" rel="noopener noreferrer" target="_blank">${esc(label)}<span class="sr"> (opens in a new tab)</span></a>` : "";
};
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const paras = (items: string[]) => items.map((p) => `<p>${esc(p)}</p>`).join("");

function layout(site: Site, o: { title: string; description: string; root: string; body: string }): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<link rel="stylesheet" href="${o.root}assets/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="${o.root}index.html">${esc(site.name)}</a>
<nav aria-label="Primary"><a href="${o.root}index.html#projects">Projects</a><a href="${o.root}index.html#approach">Approach</a><a href="${o.root}index.html#links">Links</a></nav>
</div></header>
<main id="main">
${o.body}
</main>
<footer><div class="wrap"><p>${esc(site.dataNote)}</p></div></footer>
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

export function renderCaseStudy(site: Site, cs: CaseStudy): string {
  const root = "../../";
  const project = site.projects.find((p) => p.slug === cs.slug);
  const h = (n: number, t: string) => `<h2 id="s${n}">${n}. ${esc(t)}</h2>`;
  const links = project
    ? [project.demoUrl ? `<li>${ext(project.demoUrl, "Live demo")}</li>` : `<li>Live demo: coming soon</li>`, `<li>${ext(project.repoUrl, "Source on GitHub")}</li>`].join("")
    : "";
  const body = `<article class="wrap case" style="--accent:${esc(project?.accent ?? "#0b5cd5")}">
<p class="crumb"><a href="${root}index.html#projects">&larr; All projects</a></p>
<p class="eyebrow">Case study</p>
<h1>${esc(cs.title)}</h1>
<p class="lede">${esc(cs.oneLiner)}</p>
<dl class="meta"><div><dt>Role</dt><dd>${esc(cs.role)}</dd></div><div><dt>Status</dt><dd>${esc(cs.status)}</dd></div><div><dt>Data</dt><dd>Fictional scenario, synthetic data</dd></div></dl>

<section>${h(1, "Context")}${paras(cs.context)}</section>
<section>${h(2, "Problem")}${paras(cs.problem)}</section>
<section>${h(3, "Users and jobs to be done")}<div class="table-wrap"><table><thead><tr><th scope="col">User</th><th scope="col">Job</th><th scope="col">Pain</th></tr></thead><tbody>${cs.users.map((u) => `<tr><td>${esc(u.user)}</td><td>${esc(u.job)}</td><td>${esc(u.pain)}</td></tr>`).join("")}</tbody></table></div></section>
<section>${h(4, "Goals and non-goals")}<h3>Goals</h3>${list(cs.goals)}<h3>Non-goals</h3>${list(cs.nonGoals)}</section>
<section>${h(5, "Key decisions and tradeoffs")}<div class="table-wrap"><table><thead><tr><th scope="col">Decision</th><th scope="col">Options</th><th scope="col">Chosen</th><th scope="col">Why</th><th scope="col">Cost accepted</th></tr></thead><tbody>${cs.decisions.map((d) => `<tr><td>${esc(d.decision)}</td><td>${esc(d.options)}</td><td>${esc(d.chosen)}</td><td>${esc(d.why)}</td><td>${esc(d.cost)}</td></tr>`).join("")}</tbody></table></div></section>
<section>${h(6, "What I built")}${list(cs.built)}</section>
<section>${h(7, "How AI was used")}<h3>Where</h3>${list(cs.aiUse.where)}<h3>Guardrails</h3>${list(cs.aiUse.guardrails)}<h3>What I did not trust AI to do</h3>${list(cs.aiUse.notTrusted)}</section>
<section>${h(8, "How I verified it")}${list(cs.verified.facts)}<h3>Known gaps</h3>${list(cs.verified.gaps)}</section>
<section>${h(9, "Outcome and reflection")}<h3>What worked</h3>${list(cs.outcome.worked)}<h3>What didn't</h3>${list(cs.outcome.didnt)}<h3>What I would do next</h3>${list(cs.outcome.next)}</section>
<section>${h(10, "Links")}<ul>${links}</ul></section>
</article>`;
  return layout(site, { title: `${cs.title} case study · ${site.name}`, description: cs.oneLiner, root, body });
}

/** Pure: returns every output file as path -> contents. The build script only writes this to disk. */
export function buildPages(site: Site): Map<string, string> {
  const pages = new Map<string, string>();
  pages.set("index.html", renderHome(site));
  for (const cs of site.caseStudies) pages.set(`case-studies/${cs.slug}/index.html`, renderCaseStudy(site, cs));
  return pages;
}
