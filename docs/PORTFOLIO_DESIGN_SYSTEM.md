# Portfolio design system

One person made all of this, and a visitor should be able to tell. They should also know which product they are in.

This covers the portfolio site, its case studies, QueryForge, Capability Atlas, ProductFoundry AI and the Family Quest section. The Family Quest app keeps its own look, because its users are a family and not a hiring manager.

**Status:** the standard. The pages do not fully meet it yet; the last section lists where they fall short.

## 1. Who it is for

Recruiters and hiring managers, often on a phone, often with under a minute. When a rule here conflicts with a reader understanding the page, the reader wins.

## 2. Type

One typeface, Archivo, bundled with each site under the SIL Open Font License. Nothing loads from another host.

| Role | Size | Weight and width |
|---|---|---|
| Page headline | `clamp(37px, 5vw, 66px)`, line height 1.02 | 850, 88% |
| Section headline | `clamp(30px, 3.6vw, 46px)`, line height 1.02 | 850, 88% |
| Small headline | 22 to 25px, line height 1.2 | 800, 92% |
| Lead paragraph | `clamp(19px, 1.7vw, 23px)`, line height 1.42 | 400 |
| Body | 18px, line height 1.55 | 400 |
| Notes, captions, labels | 16px. Never below 15px | 400 to 700 |

- Up to nine sizes on a page.
- Lines of text stop at about 60 characters.
- Sentence case. No all-caps labels.

## 3. Color

| Name | Value | Use |
|---|---|---|
| Ink | `#141311` | Text, header, footer, main buttons |
| White | `#ffffff` | Main background |
| Bone | `#f4f3ee` | Alternate background |
| Yellow | `#ffcf1a` | "Look here": the chosen thing, the main button on a dark background, the mark in the header |
| Muted | `#55524a` | Captions on white or bone |
| Line | `#dedbd1` | Dividers |

**One accent per product**

| Product | Accent | White on it | Yellow on it |
|---|---|---|---|
| QueryForge | Blue `#0a47ad` | 8.3:1 | 5.6:1 |
| ProductFoundry AI | Green `#12382b` | 12.9:1 | 8.7:1 |
| Capability Atlas | Red `#a82e18` | 6.8:1 | 4.6:1 |
| Family Quest section | Purple `#40267a` | 11.8:1 | 8.0:1 |

Rules for accents:

- A product uses its own accent and nobody else's. A new product gets a new one.
- The accent fills the opening screen or a result. It never colors body text.
- Red is Atlas's color, so it never means "error" anywhere. Say what is wrong in words, with an icon.
- Text needs 4.5:1. Yellow on red just clears it, so use it there at 24px and up. Yellow text on white is 1.5:1: never.

## 4. Space and layout

- Content is up to 1160px wide, with side margins of 4vw and at least 18px.
- Sections have `clamp(44px, 5.6vw, 80px)` above and below, and alternate white and bone.
- Corners are 6px on controls and 8px on panels. No pills, no shadows.
- Everything works at 320px with no sideways scroll. Columns stack; nothing is hidden on a phone.

## 5. Navigation

Every surface has the same ink header, in the same order:

1. Yellow square and the product's own name, such as **Capability Atlas**. The fictional company is never in this spot.
2. That product's sections or controls.
3. **By Jesse Liebman**, linking to the portfolio.

- A line near the top says the company is made up.
- Every app links to its case study, and every case study links to its app. Nobody reaches a dead end.
- A button says where it goes. If it opens an older version, it says that.

## 6. Interaction

- One main thing to press on each screen, already showing an example, so the page makes sense before anybody touches it.
- Pressing it must change what you conclude. If nothing changes in the reader's head, remove it.
- Whatever a press changes is on the screen when you press it. A button whose effect is further down the page reads as broken, and a test should hold this at phone and laptop size.
- Every screen says what to do next without scrolling. Yellow marks it. When something has to be picked first, the same spot says so.
- Nobody goes back up to go on. The next question or step is offered where the last one ended.
- No page-wide display switches such as "Show sources". Put the detail beside the sentence it belongs to.
- The test: somebody who has never seen it gets to the end with nobody in the room.
- Targets are at least 44px tall. The selected item is filled, not only outlined.
- Every control works by keyboard, with a 3px focus outline.
- Motion explains a change or it goes. All of it stops when the visitor asks for reduced motion.

## 7. Showing data

- The answer comes first, in a sentence. Then the picture. Then the table, for whoever wants it.
- Use counts out of ten before percentages.
- Two groups at a time in the main picture. Filled is the accent or yellow; empty is an outline or gray.
- Uncertainty, small groups and missing data are stated beside the number, not in a footnote.
- Color never carries meaning alone.
- Invented numbers are labeled as invented wherever they appear.

## 8. Telling the story

Each project follows one order:

1. The problem, in words a child could repeat.
2. So what: what it costs somebody.
3. Something to try.
4. The decision this product makes that others don't.
5. Where it comes from: the real experience behind it.
6. What went wrong first, how it was tested, what is still not known.

**Show in three layers.** Ten seconds: problem and so-what. Two minutes: the thing to try and the calls. Ten minutes: tests, method, code. Each layer makes sense without the next one.

**Writing.** Say what happened, who it affected and why it mattered. A technical term is fine once it has been explained. Don't end every paragraph on a one-liner. No claim goes in that Jesse hasn't confirmed.

**Fiction.** Companies, names, numbers and documents are invented. The kind of problem should be one Jesse has worked on. Nothing reproduces an employer's method, data or terms.

## 9. Accessibility

WCAG 2.2 AA is the floor. Before anything ships:

- Automated checks (axe) in every state, with color contrast on
- The whole main path by keyboard
- 320px wide with no sideways scroll
- Reduced motion
- One pass with a real screen reader
- One pass on a real phone

The last two have not been done on any product yet.

## 10. Where things fall short today

Measured on the current branches at 1280px, December 2026.

| Rule | QueryForge | Capability Atlas | ProductFoundry | Portfolio pages |
|---|---|---|---|---|
| Own product name in the header | Yes | No, shows the fictional company | No name at all | Yes |
| Link back to Jesse | No | No | No | Yes |
| Link to its case study | No | No | No | Yes |
| Body 18px | 16px | 17px | 17px | Yes |
| Nothing under 15px | Many, down to 11.84px | A few at 14px | A few at 14px | Yes |
| Up to nine sizes | 20 | 13 | 13 | Case studies 9, homepage 16 |
| Accent on the opening screen | Only the button and chart | Yes | Yes | Yes |
| Corners 6 and 8px, no pills | Pills and 10px panels | Close | Yes | Yes |
