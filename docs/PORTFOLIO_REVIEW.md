# Portfolio Review (2026-12-21)

> **A snapshot of that day.** The apps have been redesigned since, so the counts are out of date. This site now has its own browser tests, and every repository says all rights reserved.

A review of all four repositories together, after the three apps were built and deployed. Scope: IP and secrets, dependencies, consistency, and whether the public claims match the evidence.

## Results
| Area | Result |
|---|---|
| IP and secrets | Scanned every tracked file in all four repos for employer names, brand terms, internal-system names, credentials, keys and tokens. No findings. No `.env`, `dist` or `node_modules` is tracked. All commits are authored from the personal account. The portfolio and Atlas test suites also assert that employer names are absent |
| Dependencies | The apps ship **no runtime dependencies**. The dev toolchain had 3 advisories (2 critical, 1 moderate) in one package, `vitest`, which does not ship to visitors. Upgraded to vitest 5 in all three apps; typecheck, build and all tests pass; `npm audit` now reports 0 vulnerabilities |
| Required docs | README, acceptance criteria, architecture, decisions, verification log, CI and deploy workflows present in all three apps |
| Numbers | Acceptance criteria: 30, 35, 32. Tests: 60, 66 (after the later audit), 94. These match the READMEs, verification logs and case studies, and the portfolio's tests assert them |
| Links | All 8 external links on the live portfolio (3 demos, 4 repos, profile) return 200 |
| Disclosure | Each app labels itself fictional and synthetic on screen; the portfolio said so only in the footer (fixed, below) |

## Fixed in this review
1. Dev dependency advisories (vitest upgrade, and `vite.config.ts` now imports `defineConfig` from `vitest/config`).
2. ProductFoundry README still said "Before making this public, confirm..." although the repo is public. Removed.
3. The fictional and synthetic disclosure is now stated next to the projects, not only in the footer. The old sentence ("only built work has a case study") no longer meant anything because all three are built.

## Consistency observations
- **Evidence depth was uneven, now closed.** QueryForge and Capability Atlas ran an automated axe audit in CI; ProductFoundry was verified manually only. An axe audit of 17 ProductFoundry states was added afterwards (0 violations), so all three apps now have one.
- **Common gaps, stated in every case study:** no real screen-reader testing; end-to-end tests cover Chrome only. Real-browser E2E suites (QueryForge 18, ProductFoundry 9, Capability Atlas 23) were added after this review and run in CI.
- **Duplicated code by design.** The small DOM helper and style tokens are copied across apps (ADR: no shared package in the MVP). Acceptable at this size; revisit if a fourth app is added.
- **Shared story is consistent:** every app has acceptance criteria written first, tests named by criterion, a verification log that lists what was not done, and a case study from the same template.

## Open items that need the owner
- **Employment agreement and IP sign-off.** The scan covers what is in the repositories. It cannot confirm that no employer knowledge influenced the designs, or that the employment agreement allows personal projects. That confirmation is the owner's, and the master spec's IP checklist stays unsigned until then.
- **License.** No repository has a LICENSE file. Without one, the code is public but all rights are reserved. MIT is the common default for a portfolio; this is the owner's decision.
- **Stale remote branches.** Merged `feat/*` and `chore/*` branches remain on the remotes. Safe to delete; not deleted without the owner's say.
- **Phase 7 hardening:** a real screen-reader pass (needs the owner's machine) and Firefox and Safari E2E runs. Automated browser E2E is done.
