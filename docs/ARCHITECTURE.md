# Site Architecture

```
src/content.ts (typed data) ─► src/render.ts: buildPages(site) ─► Map<path, html>
                                                    │
                       scripts/build.ts writes ◄────┘   dist/index.html
                                                         dist/case-studies/<slug>/index.html
                       + copies src/assets               dist/assets/
                       + sitemap(pages)                  dist/sitemap.xml

src/home/ (HTML) ─► src/home.ts: homePages() ─► dist/index.html, dist/stories/<name>/index.html
```

- **`buildPages` is pure.** Tests call it directly, so no filesystem or server is needed to verify the site.
- **Content and rendering are separate.** Copy changes never touch rendering code, and tests guard invariants over the data (status vs. links, numbers vs. the QueryForge verification log).
- **Relative links everywhere.** Pages compute a `root` prefix (`""` or `"../../"`), so the output is host-path independent.
- **Almost no client JavaScript.** Only the homepage has a script, and everything shows without it. Case studies and stories have none.
- **The hand-written homepage wins.** `buildPages` still makes the earlier homepage, and `scripts/build.ts` writes `homePages()` over it.

## Invariants enforced by tests
1. Every page has `lang`, title, description, skip link, `<main>`, one `<h1>`, and no skipped heading levels.
2. Every internal link and `#fragment` resolves to something built.
3. External links are https with `noopener noreferrer`.
4. Unset demo URLs render "coming soon", never a dead link.
5. Planned projects have no case study or demo; built projects with a case study have one.
6. Content is escaped; non-http(s) URLs are dropped.
7. No placeholder text, and career figures appear only in their confirmed wording.
8. Every case study has the same eight sections, in the same order.

## Checked in a browser
`npm run e2e` opens every page in `dist/`, at the same path the live site uses. It finds the pages by looking in `dist/`, so a new page is covered without adding it to a list.

1. No sideways scroll at 320, 345, 820 and 1440px, with everything folded and unfolded.
2. axe finds nothing at 345, 820 and 1440px, in the same states.
3. Every internal link, picture and file is there, and every `#fragment` has a target.
4. The report-card button and the case-study choices work by mouse and keyboard.

It checks what the pages do, not what they say, so a wording change doesn't break it. It never rebuilds `dist/`. The deploy workflow uploads the same files it tested.

## Extending
- New page type: add a render function and register it in `buildPages`. The sitemap and the browser tests pick it up.
- Search, blog, or dark mode are out of scope for the MVP.
