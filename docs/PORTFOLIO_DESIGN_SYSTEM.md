# Portfolio design system

One person made all of this, and a visitor should be able to tell. They should also know which product they are in.

This covers the portfolio site, its case studies, QueryForge, Capability Atlas, ProductFoundry and the Family Quest section. The Family Quest app keeps its own look, because its users are a family and not a hiring manager.

**Status:** the standard. The pages do not fully meet it yet; the backlog lists where they fall short.

## 1. Who it is for

Recruiters and hiring managers, often on a phone, often with under a minute. When a rule here conflicts with a reader understanding the page, the reader wins.

## 2. Type

Two typefaces, bundled under the SIL Open Font License. Nothing loads from another host. Each has its own job:

- **Overpass** is for headings, reading and buttons.
- **Source Serif italic** is the voice: the line to remember in the accent, and quiet lines and labels in gray. Never a heading or a button.
- **Knocked out**, white on the accent with square corners, is for the few words in a headline that carry the point. Once a page.

| Role | Size | Weight and width |
|---|---|---|
| Page headline | `clamp(26px, 4vw, 44px)`, line height 1.2 | 600 |
| Section headline | `clamp(26px, 3vw, 34px)`, line height 1.25 | 600 |
| Small headline | 20 to 22px, line height 1.25 | 600 |
| Lead paragraph | `clamp(18px, 1.6vw, 20px)`, line height 1.45 | 400 |
| Body | 18px, line height 1.55 | 400 |
| Notes, captions, labels | 16px. Never below 15px | 400 |

- Overpass has one width and looks a little lighter than it is. Headings are 650, and nothing else goes past 600. Page headlines and the big numbers are 700.
- The font rule moves the letters down slightly (`ascent-override`), because Overpass sits high in a button. Safari ignores that, and the letters there sit about a pixel higher.
- Heavy type in quantity gives people a headache. The apps follow the same rule.
- Different kinds of line have to look different. A label is the accent, the line to remember is larger and in the accent, before is gray and after is solid accent, and the lesson sits on pale yellow (`#fff3c4`).
- Bright yellow is for one button or a small mark, never a whole section.
- In the apps, a good choice and a weak one never look or read alike: a check on green, a cross on red, a dash on pale yellow, always with a word.
- Say less. Every homepage line, apart from the footer, fits on one line on a laptop. On a 390px phone, headings, labels and buttons do too, and the sentence under a heading gets two lines, so it can make sense by itself. The ad row is told in sentences: one line on a laptop, two on a phone. Stories without a drawing are links by name under "More stories". The Family Quest story is three short headings, each with one line under it. The line on who chose what is told in sentences too. A test holds this.
- Long text is dark on light. White text is for short labels.
- Up to nine sizes on a laptop page.
- On a phone, up to 480px: Overpass only, and four sizes. 28 for the headline, 22 for sections, 18 for small headlines, 16 for the rest. The menu is 15. The apps use 26, 18 and 16.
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
| ProductFoundry | Green `#12382b` | 12.9:1 | 8.7:1 |
| Capability Atlas | Red `#a82e18` | 6.8:1 | 4.6:1 |
| Family Quest section | Purple `#40267a` | 11.8:1 | 8.0:1 |

On a phone, the homepage is ink, gray, bone and yellow. A product's color starts on its own page.

Rules for accents:

- A product uses its own accent and nobody else's. A new product gets a new one.
- On this site the accent colors buttons and marks, and a pale tint of it sits behind a result. It never colors body text.
- Red is Atlas's color, so it never means "error" anywhere. Say what is wrong in words, with an icon.
- Text needs 4.5:1. Yellow on red just clears it, so use it there at 24px and up. Yellow text on white is 1.5:1: never.

## 4. Space and layout

- Content is up to 1160px wide, with side margins of 4vw and at least 18px.
- Sections have `clamp(44px, 5.6vw, 80px)` above and below, and alternate white and bone.
- Corners are 6px on controls and 8px on panels. No pills, no shadows.
- Everything works at 320px with no sideways scroll. Columns stack. Supporting detail on a phone waits behind a button that names it, or is on the page the line links to.

## 5. Navigation

Every surface has the same ink header, in the same order:

1. Yellow square and the product's own name, such as **Capability Atlas**. The fictional company is never in this spot.
2. **By Jesse Liebman**, linking to the portfolio.

- A line near the top says the company is made up.
- Every app links to its case study, and every case study links to its app. Nobody reaches a dead end.
- A button has a box and a link has an underline. The menu is made of buttons.
- On a phone, the homepage menu stays at the top in one 54px row while the name scrolls away. A link lands below it, so it never covers a heading.
- On the homepage, a story opens from its own underlined headline. There is no separate "Read the story".
- A picture on a card has to be readable at the size it shows. If it isn't, write the result out.
- A button says where it goes. If it opens an older version, it says that.

## 6. Interaction

**Less comes first.** Before adding something, take something out.

- The homepage is at most five sections and 461 words, and 5,000px tall at 345px, not counting the three app results. A test holds this. Longer stories get their own page.
- An app gets from the first screen to the end in four steps or fewer, with no tour. If it needs a tour, it needs fewer things on it.
- A screen has one idea. Whatever backs it up is folded away under a name that says what it is.
- One way to save, one way back.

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

See [BACKLOG.md](BACKLOG.md).
