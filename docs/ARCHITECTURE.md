# Site Architecture

```
src/content.ts (typed data) ─► src/render.ts: buildPages(site) ─► Map<path, html>
                                                    │
                       scripts/build.ts writes ◄────┘   dist/index.html
                       + copies style.css                dist/case-studies/<slug>/index.html
                                                         dist/assets/style.css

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

## Extending
- New page type: add a render function and register it in `buildPages`.
- Search, blog, or dark mode are out of scope for the MVP.
