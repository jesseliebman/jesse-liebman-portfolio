# Phased Implementation Plan

> **A record of the first release (2026-12-21).** The test counts below are from that date. All four sites have been redesigned since. What is left to do is in [BACKLOG.md](BACKLOG.md).

Gate rule: a phase is done only when its exit criteria are met and tests pass.

| Phase | Scope | Exit criteria |
|---|---|---|
| 0. Foundations | Master spec, plan, case-study template, repo scaffolds | Docs committed; four repos cloned |
| 1. QueryForge acceptance | `queryforge/docs/ACCEPTANCE_CRITERIA.md` approved | Criteria are testable and numbered |
| 2. QueryForge MVP | Synthetic data, registry, validation, executor, planner, UI | All AC met; tests, typecheck, build green; manual hero-flow check |
| 3. QueryForge release | CI, Pages deploy, README polish, case study | Live URL; case study drafted |
| 4. Portfolio site | Intro, case-study pages, links | Site live with QueryForge case study; others marked "In progress" |
| 5. ProductFoundry AI MVP | Option scoring, decision log, requirements generator | Own AC doc, tests, deploy |
| 6. Capability Atlas MVP | Capability templates, 2-3 widgets, publish preview | Own AC doc, tests, deploy |
| 7. Hardening | Automated E2E, a11y audit, `npm audit`, IP checklist, outside reader review | Checklist signed off |

## Sequencing rationale
QueryForge first: it has the strongest trust and technical-credibility story, and its validation pattern (guardrails around an AI-style planner) is reused conceptually by the other two apps. The portfolio site comes before the other apps so there is a public home early; unfinished apps are labeled honestly.

## Risks
| Risk | Mitigation |
|---|---|
| Scope creep on QueryForge | Frozen AC; extras go to a "Later" list |
| Looks like toy data | Realistic seasonality, skew and quirks in the generator, deterministic seed |
| "AI" claim is hollow | Label the planner as rule-based; show the guardrails doing real work; interface for LLM swap |
| Employer IP concerns | Fictional scenario, independent code, boundary checklist before publishing |
| Pages deploy friction | CI builds the static output; manual deploy fallback documented |

## Status
- [x] Phase 0 docs
- [x] Phase 1 acceptance criteria drafted
- [x] Phase 2 QueryForge MVP built (42 tests; see queryforge/docs/VERIFICATION.md)
- [x] Phase 3 QueryForge release: CI green, deployed to Pages
- [x] Phase 5 ProductFoundry AI MVP built and deployed (35 AC, 49 tests); case study and demo linked on the site
- [x] Phase 6 Capability Atlas MVP built and deployed (32 AC, 94 tests); case study and demo linked on the site
- [x] Phase 4 portfolio site built (21 tests); deployed to Pages; QueryForge demo linked
