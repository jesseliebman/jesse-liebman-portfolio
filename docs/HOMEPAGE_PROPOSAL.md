# Homepage proposal

**Status: a proposal for review. Not published.** `npm run build` ignores `prototypes/`, and the page is marked `noindex`. To see it, open `prototypes/home/index.html` in a browser. No install needed.

## The three directions, compared

| | A: the builder | B: the systems thinker | C: the experience |
|---|---|---|---|
| Opens with | "I build what the problem needs." | "The information was already there. The capability wasn't." | "Different industries. Different problems. One way of working." |
| Strongest at | Directness, and something working on the first screen | One idea made visible: scattered pieces become one answer | Making the person the subject. Four seats explain why the work looks the way it does |
| Weakest at | The first screen is a product demo, so a fictional company introduces the person | Abstract until the button is pressed; little sense of who is speaking | The opening line fits many people; the strongest copy is hidden behind tabs |

All three share one problem: the previews carried so much detail that the invented companies took over the page.

## The proposal: four seats, one answer

Take C's subject, B's gesture and A's voice.

- **The spine is C.** The page is about someone who has worked in four functions. The headline comes from C's own copy: the answer lives between them.
- **The interaction is B's.** The four seats *are* the fragments. Each sees part of one problem; "Connect them" shows what none could see alone. That is the method, shown in one click.
- **The voice is A's.** Short and plain. "I build what the problem needs" opens the work section, where it can be proved.
- **The fictional companies step back.** The home page names none of them. Each project gets a problem, what it shows about the person, and one picture.

Order: who I am, what each seat left me with, how I work, what I built, how I use AI, off the clock.

| Must communicate | Where |
|---|---|
| Professional experience | The hero, then "What each seat left me with" |
| Systems thinking | "Connect them", then the reporting-process story |
| Technical execution | Three running apps, with links to each and to how it was decided |
| Use of AI | What I hand it, what I keep, why I check |
| Distinct value of each project | One problem and one trait each: refusing to guess, deciding in the open, keeping a page true |

Without JavaScript, all four views and the answer show. The live site has no script; this adds about 20 lines.

## Is the current site accurate?

Checked against each app's `main` branch, which is what is live.

| Claim on the site | Result |
|---|---|
| QueryForge: 60 automated and 18 end-to-end tests | Correct today: ran, 60 and 18 pass |
| ProductFoundry: 66 and 9 | Correct: ran, 66 and 9 pass |
| Capability Atlas: 94 and 23 | Correct: ran, 94 and 23 pass |
| QueryForge describes a fictional retailer, nine metrics and seven example questions | Correct today. **Wrong the moment QueryForge PR 2 merges** |
| Thesis: "reliable, usable, and honest about its limits" | Not false, but any product manager could say it. The proposal drops it |

### Text to use when QueryForge PR 2 merges

Merge both on the same day. The case study needs a rewrite, not a patch: the company, dataset, questions and results all change. Facts to use, from that branch:

- Summary: "Ask in plain words which channels bring in customers who stick around. It makes you choose what 'stick around' means, shows the answer with its checks, and says no when the data can't support one."
- Fictional company: Quillbright, a language-learning subscription. 9,557 synthetic members.
- 73 acceptance criteria, 93 automated tests, 29 end-to-end tests.
- The tests in `tests/site.test.ts` that pin the old counts change with it.

## Decisions needed

1. Is "four seats" the right opening, or should a working demo lead?
2. The reporting-process story says the 21 days came down, without saying to what. Which end figure should it use?
3. Is naming Chicago, the book, refereeing and Family Quest on the public page right? The current site mentions none of them, and ADR-004 says to add personal history deliberately.
4. Should Family Quest have a link?
5. Is this page adopted as designed, or is its copy moved into the existing generator and look?

## Checked

44 unit tests pass (38 existing, 6 for this page). In Chromium: no automated accessibility violations and no sideways scroll at 320, 375, 768, 1024 and 1440px, before and after connecting; the button works by keyboard; the page is complete without JavaScript. Not checked in other browsers, with a screen reader, or with real visitors.

Typeface: Archivo, bundled under the SIL Open Font License. No request leaves the page.
