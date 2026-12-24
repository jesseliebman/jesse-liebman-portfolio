# Jesse Liebman: Portfolio

Personal site: a homepage, work stories, and a case study for each app. Static HTML. The homepage has one small script, and the page works without it.

> Three independent apps, each built with a fictional scenario and synthetic data. No employer code, data, documents, or branding.

| App | Purpose | Status |
|---|---|---|
| [QueryForge](https://github.com/jesseliebman/queryforge) | Ask a business question, get an answer you can trust or a straight no | [Live demo](https://jesseliebman.github.io/queryforge/) |
| [ProductFoundry](https://github.com/jesseliebman/productfoundry-ai) | Check a reason before you build on it, then choose a fix and say why | [Live demo](https://jesseliebman.github.io/productfoundry-ai/) |
| [Capability Atlas](https://github.com/jesseliebman/capability-atlas) | Turn scattered notes into one page, where every sentence shows its source | [Live demo](https://jesseliebman.github.io/capability-atlas/) |

`main` is the source of truth. Every push to it deploys, so start each change from the latest `main`, on its own branch.

## Setup
Requires Node 24 (runs TypeScript directly; no bundler).

```powershell
npm install
npx playwright install chromium   # once, for the browser tests
npm run typecheck
npm test          # content, link, share-picture, sitemap and honesty checks
npm run build     # writes dist/
npm run e2e       # browser tests of the dist/ you just built
npm run preview   # serves dist/ at http://127.0.0.1:4173
```

## Editing content
- **Homepage and work stories:** plain HTML in [`src/home/`](src/home). Edit the files directly. A new file in `src/home/stories/` becomes a page, and a test fails until the homepage links to it.
- **Case studies:** [`src/content.ts`](src/content.ts), rendered by [`src/render.ts`](src/render.ts).

In `src/content.ts`:

- **Go-live of a demo:** set `demoUrl` on the project. The "coming soon" text becomes a link automatically.
- **Add a case study:** add an entry to `caseStudies` and set `caseStudy: true` on the project. Tests fail if the two disagree.
- `status` is `mvp-built`, `in-progress` or `planned`. Planned projects cannot have a case study or demo (enforced by tests).

**Share pictures:** `src/assets/share-*.png` use the headlines on the site. After a headline changes, run `npm run share`, look at the four pictures, and commit them.

**Card pictures:** `src/assets/card-*.webp` are cut from the full app pictures. After an app picture changes, run `npm run cards`, look at the three files, and commit them.

**Sitemap:** the build writes `sitemap.xml` from the pages it made. A new page is added by itself.

## Layout
```
src/home/        the homepage and work stories, as HTML, with their styles and script
src/content.ts   typed content for the case studies
src/render.ts    pure functions: content -> HTML pages (escapes everything)
src/style.css    styles (copied to dist/assets)
src/assets/      pictures, the icon and the font
scripts/         build.ts (writes dist/), serve.ts (local preview), sitemap.ts, share.ts (draws the share pictures), cards.ts (cuts the card pictures)
tests/           Vitest suite
e2e/             Playwright suite: sideways scroll, axe, internal links, and the things a visitor can press, on every built page
docs/            BACKLOG, PORTFOLIO_DESIGN_SYSTEM, MASTER_SPEC, IMPLEMENTATION_PLAN, CASE_STUDY_TEMPLATE, ARCHITECTURE, DECISIONS
```

## Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

## Deployment
GitHub Pages via `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions"). It runs the type check, unit tests, build and browser tests, then uploads the build that passed. If anything fails, nothing is published. To run it by hand, use "Run workflow" on the Actions tab.

All links are relative, so it works at a project-site path such as `/jesse-liebman-portfolio/` or at a custom domain root.

## Security and IP notes
- Content is escaped on output; only `http(s)` URLs become links; external links use `rel="noopener noreferrer"`.
- No cookies, analytics, third-party scripts, fonts, or network calls.
- Career figures on the site were confirmed by Jesse, and tests hold their exact wording.

## License
The source code is under the [MIT License](LICENSE). Original written content, case studies, demonstration narratives, screenshots and visual assets are © 2026 Jesse Liebman, all rights reserved. [LICENSE-CONTENT.md](LICENSE-CONTENT.md) says which is which, including in files that hold both.

The Archivo font has [its own license](src/assets/ARCHIVO-LICENSE.txt).
