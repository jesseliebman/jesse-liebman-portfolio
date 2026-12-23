# Homepage proposal

**Status: a proposal for review. Not published.** `npm run build` ignores `prototypes/`, and the page is marked `noindex`. To see it, open `prototypes/home/index.html` in a browser. No install needed.

## Who it is for

Recruiters and hiring managers. They are deciding in under a minute whether to talk to this person, so every block answers three things: what was the problem, what did Jesse do, and so what.

## What changed in this version

| Before | Now | Why |
|---|---|---|
| "The answer usually lives between the seats" | "It took 21 days to make one report. I got it down to 3." | The seats idea had to be explained. This one doesn't |
| Four seats and a "Connect them" button about an invented gym | One report, 21 squares, one button | A true story, and a child can follow it |
| A table of job functions | Mattresses, travel cards, textbooks, seller software, roofs | Real businesses. Each ends with the one thing it taught |
| Family Quest as a sentence | A full block with its story and something to press | It shows the same instinct at home |
| A book, and refereeing in the present | No book. Refereeing in the past tense | Accuracy |
| Three unrelated looks | One family | See below |

The line "I connect what others see separately, then build what becomes possible" survives in plainer words under the headline.

## One family, one colour each

The projects used to look like four companies. The audience is hiring one person, so everything now shares a typeface, a dark header with a small yellow square, off-white and yellow. Each product keeps one colour: QueryForge blue, ProductFoundry green, Capability Atlas red, Family Quest purple. Yellow always means "look here".

## Functional and simulated

| Part | What it is |
|---|---|
| Fix the report | Works. The two figures are Jesse's; the picture is an illustration |
| QueryForge figure | Rounded from the rebuilt app: 60% and 34% |
| ProductFoundry and Atlas figures | Taken from the design prototypes, which are not live yet |
| Family Quest | A sketch with made-up jobs. It is not the real app; the button opens the public demo |

Without JavaScript, both figures and every job simply show.

## Before this could be published

1. Jesse approves the words, the look and the personal details. Three career figures are left out of this public draft until their wording is settled.
2. The project links open the apps as they are live today. The page describes QueryForge after its PR 2 merges, and shows the ProductFoundry and Atlas prototypes, so those have to go live first or the figures have to change.
3. Family Quest links to its public demo, at Jesse's request. The repo stays private and no family names are on the page. Open the demo once before publishing: it has not been opened from the build environment, whose network blocks it.
4. ADR-004 keeps employers and years of experience off the site, so the page describes businesses by type. Changing that is Jesse's call.
5. Decide whether this page replaces the generated home page or its words move into the existing generator.

The QueryForge case study is rewritten on its own branch, because it should go live on the same day as QueryForge and not wait for this page.

## Checked

Unit tests pass. In Chromium: no automated accessibility violations and no sideways scroll at 320, 375, 768, 1024 and 1440px, before and after using both interactive parts by keyboard; the page is complete without JavaScript. Not checked in other browsers, with a screen reader, or with real visitors.

Typeface: Archivo, bundled under the SIL Open Font License. No request leaves the page.
