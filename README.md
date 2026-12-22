# Jesse Liebman: Portfolio

Personal site: professional introduction, project cards, a case study per built project, and links to demos and code. Static HTML generated from typed content; no runtime JavaScript.

> Three independent apps, each built with a fictional scenario and synthetic data. No employer code, data, documents, or branding.

| App | Purpose | Status |
|---|---|---|
| [QueryForge](https://github.com/jesseliebman/queryforge) | Governed analytics and trustworthy AI-assisted reporting | MVP built; [live demo](https://jesseliebman.github.io/queryforge/) |
| [ProductFoundry AI](https://github.com/jesseliebman/productfoundry-ai) | Decision lab: ambiguous problem to traceable decision | MVP built; [live demo](https://jesseliebman.github.io/productfoundry-ai/) |
| [Capability Atlas](https://github.com/jesseliebman/capability-atlas) | Capability discovery and documentation | MVP built; [live demo](https://jesseliebman.github.io/capability-atlas/) |

## Setup
Requires Node 24 (runs TypeScript directly; no bundler).

```powershell
npm install
npm test          # content, link, accessibility-structure and honesty checks
npm run typecheck
npm run build     # writes dist/
npm run preview   # serves dist/ at http://127.0.0.1:4173
```

## Editing content
All copy is in [`src/content.ts`](src/content.ts). Rendering lives in [`src/render.ts`](src/render.ts) and has no prose.

- **Go-live of a demo:** set `demoUrl` on the project. The "coming soon" text becomes a link automatically.
- **Add a case study:** add an entry to `caseStudies` and set `caseStudy: true` on the project. Tests fail if the two disagree.
- **Add contact links** (for example LinkedIn): append to `links`. Do not add anything you would not want public.
- Status badges come from `status`: `mvp-built`, `in-progress`, `planned`. Planned projects cannot have a case study or demo (enforced by tests).

## Layout
```
src/content.ts   typed site content (single source of truth for copy)
src/render.ts    pure functions: content -> HTML pages (escapes everything)
src/style.css    styles (copied to dist/assets)
scripts/         build.ts (writes dist/), serve.ts (local preview)
tests/           Vitest suite
docs/            MASTER_SPEC, IMPLEMENTATION_PLAN, CASE_STUDY_TEMPLATE, ARCHITECTURE, DECISIONS
```

## Homepage proposal
A proposed redesign, not published: open `prototypes/home/index.html`. The reasoning is in [docs/HOMEPAGE_PROPOSAL.md](docs/HOMEPAGE_PROPOSAL.md).

## Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

## Deployment
GitHub Pages via `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions"). All links are relative, so it works at a project-site path such as `/jesse-liebman-portfolio/` or at a custom domain root.

## Security and IP notes
- Content is escaped on output; only `http(s)` URLs become links; external links use `rel="noopener noreferrer"`.
- No cookies, analytics, third-party scripts, fonts, or network calls.
- Tests assert that site copy contains no employer names and no numeric experience claims.
- Before you make this public: confirm your employment agreement allows personal projects, and that every statement on the site is one you can stand behind.
