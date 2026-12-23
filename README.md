# Jesse Liebman: Portfolio

Personal site: a homepage, four work stories, and a case study for each app. Static HTML. The homepage has one small script, and the page works without it.

> Three independent apps, each built with a fictional scenario and synthetic data. No employer code, data, documents, or branding.

| App | Purpose | Status |
|---|---|---|
| [QueryForge](https://github.com/jesseliebman/queryforge) | Ask a business question, get an answer you can trust or a straight no | [Live demo](https://jesseliebman.github.io/queryforge/) |
| [ProductFoundry AI](https://github.com/jesseliebman/productfoundry-ai) | Check a reason before you build on it, then choose a fix and say why | [Live demo](https://jesseliebman.github.io/productfoundry-ai/) |
| [Capability Atlas](https://github.com/jesseliebman/capability-atlas) | Turn scattered notes into one page, where every sentence shows its source | [Live demo](https://jesseliebman.github.io/capability-atlas/) |

`main` is the source of truth. Every push to it deploys, so start each change from the latest `main`, on its own branch.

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
- **Homepage and work stories:** plain HTML in [`src/home/`](src/home). Edit the files directly. A new file in `src/home/stories/` becomes a page, and a test fails until the homepage links to it.
- **Case studies:** [`src/content.ts`](src/content.ts), rendered by [`src/render.ts`](src/render.ts).

In `src/content.ts`:

- **Go-live of a demo:** set `demoUrl` on the project. The "coming soon" text becomes a link automatically.
- **Add a case study:** add an entry to `caseStudies` and set `caseStudy: true` on the project. Tests fail if the two disagree.
- **Add contact links** (for example LinkedIn): append to `links`. Do not add anything you would not want public.
- Status badges come from `status`: `mvp-built`, `in-progress`, `planned`. Planned projects cannot have a case study or demo (enforced by tests).

## Layout
```
src/home/        the homepage and work stories, as HTML, with their styles and script
src/content.ts   typed content for the case studies
src/render.ts    pure functions: content -> HTML pages (escapes everything)
src/style.css    styles (copied to dist/assets)
scripts/         build.ts (writes dist/), serve.ts (local preview)
tests/           Vitest suite
docs/            BACKLOG, PORTFOLIO_DESIGN_SYSTEM, MASTER_SPEC, IMPLEMENTATION_PLAN, CASE_STUDY_TEMPLATE, ARCHITECTURE, DECISIONS
```

## Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

## Deployment
GitHub Pages via `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions"). All links are relative, so it works at a project-site path such as `/jesse-liebman-portfolio/` or at a custom domain root.

## Security and IP notes
- Content is escaped on output; only `http(s)` URLs become links; external links use `rel="noopener noreferrer"`.
- No cookies, analytics, third-party scripts, fonts, or network calls.
- Career figures on the site were confirmed by Jesse, and tests hold their exact wording.
