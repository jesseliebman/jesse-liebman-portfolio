# Site Decisions

## ADR-001: Static generator in about 100 lines, no framework or bundler
- **Options:** Astro/Next/Eleventy; Vite SPA; custom generator.
- **Chosen:** Custom generator that runs TypeScript directly on Node 24.
- **Why:** Two page types and no interactivity. Zero build-tool dependencies means little to audit or break. Real HTML is best for SEO, sharing, and accessibility.
- **Deviation from the master spec:** The master spec names Vite for all apps; this site does not need it. Spec updated to say "Vite for interactive apps".
- **Cost:** Hand-rolled templating; revisit if the site grows past a handful of page types.

## ADR-002: Typed content as the single source of copy
- Lets tests enforce honesty rules (planned vs. built, links vs. status) mechanically.

## ADR-003: Only built work gets a case study or demo link
- A portfolio that links to unfinished work as if complete undermines the trust thesis. Planned projects are shown with a "Planned" badge and no demo.

## ADR-004: No employer name and no invented biography
- The introduction states role and approach only. Years of experience, past employers, and outcomes are not asserted. Tests enforce this. Add personal history deliberately and only what is true, public, and cleared.

## ADR-005: Case-study numbers must match the source repo
- The case study quotes 30 criteria and 42 tests; a test asserts those strings so a change in QueryForge prompts a content update. (Manual sync; there is no cross-repo automation.)

- Update (2026-12-22): QueryForge was rebuilt around a fictional media company. The case study now quotes 77 criteria, 99 automated and 30 end-to-end tests, and must be merged the same day as QueryForge PR 2. Until then the live demo is still the retail version.

## ADR-006: Light theme only, system fonts
- Fast, private (no font requests), and consistent with QueryForge. Dark mode is a later enhancement.

## ADR-007: Case studies start with the short version
- The first format was ten numbered sections with two tables, the same shape as an internal spec. The readers are recruiters and hiring managers, and most of them decide in under a minute.
- Every study now has the same order: the short version with its so-what, where it comes from, one thing to press, the calls I made and what they cost, what I got wrong first, where AI stopped, how it was tested with its gaps, what's next. Test counts are still there, near the end.
- The thing to press uses native `details` elements that share a name. The site still ships no JavaScript.
- ProductFoundry and Capability Atlas are told as a first version and a new design, because only the first versions are live. Each page says so, and its demo button says "Open the first version". Change both lines when the new designs ship.
- The whole site takes the family look, with Archivo bundled under the SIL Open Font License. This replaces ADR-006's system fonts. No request leaves the site.

## ADR-008: The homepage and work stories are written by hand
- `src/home/` holds them as plain HTML, and the build puts them in place of the generated homepage. Rejected: fitting them into the generator, which would have needed a template used once. Case studies are still generated. Cost: two stylesheets.
- The site now states confirmed years and figures. This replaces the part of ADR-004 that left them out. It still names no employer.
- The new ProductFoundry and Atlas designs are at the front of their sites, so the case studies describe those. This replaces the "first version" line in ADR-007.

## ADR-009: The homepage is five sections, not eight
- On the owner's phone it was 18 screens long and 1,227 words, and the owner wondered if there was a bottom. Now it is about 7 screens.
- The three questions stay, as one card each. Past work is a list of links, because each story already has a page. "How I learned", the sandbox, where AI fits and refereeing moved, in full, to `stories/how-i-learned`.
- Family Quest shows a real screen from its public demo instead of a toy that ended on "Get your skates!". What the page says about it was checked against the app.
- The closing line "Got a report that takes 21 days?" is gone. It only made sense to somebody who remembered the card at the top.
- The menu of apps in the opening is gone too, because the apps are now the next thing on the page.
