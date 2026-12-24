# Master Portfolio Specification

Status: v0.1 (2026-12-21) · Owner: Jesse Liebman

> **This is the plan the first release was built from.** Where a newer document disagrees, the newer one is right. What has changed since:
>
> - **Look and type:** [PORTFOLIO_DESIGN_SYSTEM.md](PORTFOLIO_DESIGN_SYSTEM.md) replaces the visual language in section 2. The font is Archivo, not system fonts.
> - **The apps:** all three were redesigned, so the hero flows in section 3 describe the first versions. QueryForge's made-up company is now Moosetail Media, not Lumen Outfitters.
> - **Case studies:** [ADR-007](DECISIONS.md) replaces the format in section 9.
> - **Testing:** every site has automated browser tests, and this one won't deploy unless they pass.
> - **License:** decided. The code is MIT; the writing and pictures are not. See the [README](../README.md#license).

## 1. Product positioning and audience

**Thesis.** A product manager with strong judgment plus AI-assisted technical execution can ship software that is reliable, usable, and honest about its limits.

**What the portfolio must prove** (each claim is backed by a running artifact, not a slide):

| Claim | Evidence |
|---|---|
| I define metrics and trust boundaries, not just dashboards | QueryForge: metric registry, validation engine |
| I turn ambiguity into decisions and requirements | ProductFoundry AI: decision framework, requirements generator |
| I make capability and process legible to others | Capability Atlas: templates, widgets, publishing flow |
| I can execute technically with AI assistance, with discipline | Tests, CI, ADRs, and case studies in every repo |

**Target audiences** (in priority order)
1. Hiring managers and directors for Senior Technical PM / AI PM roles. They skim for 3 minutes and need one wow moment per app.
2. Engineering and data leaders who judge technical credibility. They read the architecture docs and tests.
3. Peers and recruiters who want a clear story and links.

**Non-goals.** Not a production SaaS. No user accounts, no real data, no payments, no claims of production usage.

## 2. Shared design principles

1. **Trust over cleverness.** Any AI-assisted output shows what it used, what it assumed, and what checks it passed. When it cannot answer, it says so.
2. **Governed by default.** Definitions live in one place (a registry or template) and everything else derives from it.
3. **Narrow and finished beats broad and rough.** Each MVP has one hero flow that works end to end.
4. **Explain the decision.** Every non-obvious choice gets a short ADR with tradeoffs.
5. **Demo-first, zero-setup.** Every app runs from a public URL with no login and no API keys.
6. **Accessible and calm UI.** WCAG AA contrast, keyboard operable, no motion required, light theme first.
7. **Honest labels.** Synthetic data and rule-based "assistants" are labeled as such in the UI and README.

Shared visual language: a neutral base, one accent color per app, system font stack, 8px spacing grid, card-based layout, consistent status colors (pass/warn/fail) always paired with an icon or text, never color alone.

## 3. Application architecture

All apps are **static, client-side TypeScript apps**. Interactive apps use Vite; the portfolio site is a plain static generator (see its ADR-001). This is deliberate (see ADR-001 in each repo): free hosting, instant demos, no secrets to leak, and nothing that can reach employer systems.

```
Browser
 ├─ UI layer (vanilla TS + CSS, no framework in MVP)
 ├─ Domain core (pure TS, no DOM; fully unit tested)
 └─ Synthetic data / content (generated or checked-in JSON, seeded and deterministic)
```

| Repo | Core idea | Hero flow |
|---|---|---|
| `queryforge` | Registry-governed metrics, validated queries | Ask a question, get a result with SQL, lineage and validation checks |
| `productfoundry-ai` | Structured discovery to decision to requirements | Score options, record a decision, export requirements |
| `capability-atlas` | Templated capability pages with live widgets | Browse a capability, edit a template, preview publish |
| `jesse-liebman-portfolio` | Story and links | Intro, three case studies, demo links |

**AI usage policy.** MVPs ship a deterministic, rule-based assistant behind an interface (`Planner`, `Generator`). An LLM-backed implementation can be swapped in later, but it is out of MVP scope. The guardrail layer (validation) is identical either way, which is the point being demonstrated.

## 4. Repository strategy

- Four independent repos under `github.com/jesseliebman/`. No shared package in MVP; duplication of small UI tokens is cheaper than a monorepo and keeps each repo independently reviewable.
- Local working layout: `Documents/portfolio/<repo>`.
- Trunk-based: `main` is always deployable; work lands via short-lived branches and PRs (even solo, for CI and history).
- Conventional commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Each repo contains: `README.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md` (ADRs), `docs/ACCEPTANCE_CRITERIA.md`, tests, CI workflow, `.gitignore`.
- Master spec, plan, and case-study templates live in `jesse-liebman-portfolio/docs/` and are the source of truth.

## 5. Development standards

- Language: TypeScript, `strict: true`. Node 22+ (developed on Node 24).
- Tooling: Vite, Vitest, `tsc --noEmit` as the typecheck gate. No lint config in MVP beyond the compiler (tradeoff: fewer deps; revisit at Phase 5).
- Domain logic is pure and has no DOM access. UI code is thin.
- All data is seeded and deterministic so tests are stable.
- Definition of done for a feature: acceptance criterion exists, test covers it, `npm test` and `npm run typecheck` and `npm run build` pass, README updated if behavior changed.
- Docs: decisions are recorded when made, not reconstructed later.
- AI-assisted development: AI output is treated as an untrusted draft. Everything merged has a test or a manual verification note.

## 6. Security and IP boundaries

**Hard rules**
1. No employer code, data, schemas, documents, screenshots, metric names, branding, or credentials. Nothing is copied or adapted, including "just the structure".
2. Fictional company names and a synthetic dataset only. The scenario for QueryForge is a made-up online retailer, "Lumen Outfitters".
3. No real personal data, including the author's, beyond what is on the public portfolio page.
4. No secrets in any repo. Apps need none. `.env*` is gitignored as a safety net.
5. Work on this portfolio is done on personal accounts and personal time/devices where required by employer policy. Check your employment agreement before publishing.
6. Do not push using an employer GitHub login.

**Application security**
- User input is never inserted as HTML; render with `textContent` or an escaping helper.
- No `eval`, no dynamic code from input; queries compile from a structured spec, not from raw user SQL.
- No third-party network calls at runtime. No analytics in MVP.
- Dependencies kept minimal; `npm audit` run before release.

**Pre-publish checklist** is in each repo's README ("Before you make this public").

## 7. MVP acceptance criteria (portfolio level)

The portfolio MVP is accepted when:
1. QueryForge is live with a working hero flow and its own acceptance criteria met (see its doc).
2. Portfolio site links to every live demo and repo and has one case study per shipped app.
3. Every repo has README, setup steps, architecture explanation, passing tests, and CI.
4. A cold visitor can understand each app's value in under 60 seconds (checked by one outside reader).
5. No IP-boundary violations (checklist signed off).
6. ProductFoundry AI and Capability Atlas ship at least a thin, honest MVP, or are clearly labeled "In progress" on the site. Do not link to unfinished work as if complete.

## 8. Testing and deployment requirements

**Testing pyramid**
- Unit: domain core, 90%+ of logic paths that carry trust claims (validation, calculations).
- Property/consistency: reconciliation invariants (e.g., breakdown totals equal grand total).
- Integration: spec to result to checks, using the shipped dataset.
- Smoke/UI: manual checklist per release, plus browser check of the hero flow. Automated E2E added in Phase 5.
- Accessibility: keyboard pass and contrast check per release.

**CI** (GitHub Actions): install, typecheck, test, build on every push and PR.

**Deployment**: GitHub Pages from `main` via Actions (static `dist/`). Vite `base` set per repo. Each deploy is tagged with a version and the README shows the live URL.

## 9. Case-study template

See `CASE_STUDY_TEMPLATE.md`. Every case study is one page and follows: Context, Problem, Users, Goals and non-goals, Decisions and tradeoffs, What I built, How I verified it, Outcome and what I would do next, Links.

## 10. Open decisions (owner input welcome)

| # | Decision | Default |
|---|---|---|
| 1 | License | MIT, unless employer policy says otherwise |
| 2 | Hosting | GitHub Pages |
| 3 | Custom domain | None in MVP |
| 4 | LLM-backed planner | Post-MVP, behind the same interface |
