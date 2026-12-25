# Jesse Liebman's portfolio

The homepage and work stories are HTML in `src/home/`. The case studies are in `src/content.ts`. The look and layout rules are in `docs/PORTFOLIO_DESIGN_SYSTEM.md`: read it before changing a screen.

## The job
- This is a round of small, specific changes. Don't rebuild a screen, rename a product or add a concept unless the task says to.
- Start a new branch from the latest `main`. One pull request per session. Don't merge it: a push to `main` deploys the site.

## Facts
- Never invent a fact about Jesse, a job or a result. If one is missing, leave the line out and list it at the end.
- Never name an employer.
- If Jesse pastes a block of facts, never commit the block. Nothing marked DON'T PUBLISH goes in a file, a commit or a pull request.

## Words
- Plain, short, first person. Sentence case. Explain any technical term.
- Tests hold approved wording and career facts. If the task changes one, update the test and say why in the commit. Never delete or skip a test to get a pass.
- Write each real decision in `docs/DECISIONS.md`: what was chosen, what was rejected and what it cost.

## Commands
Node 24.

```bash
npm ci              # install
npx playwright install chromium   # once, for the browser tests
npm run typecheck
npm test            # unit tests
npm run build       # writes dist/
npm run e2e         # tests the dist/ you just built, so build first
npm run preview     # serves dist/ at http://127.0.0.1:4173
```

If a headline changes, run `npm run share`, look at the pictures it draws and commit them.

## Before you finish
1. Run the type check, unit tests, build and browser tests, in that order. All four have to pass.
2. Open every changed screen at 345x740 and 1440x900, and look at it.
3. End with three lists: done, not done and why, and what Jesse has to decide.

## Keep these
A change that weakens one of these needs Jesse's say.
- The 21-days-to-3 card and its button.
- The before-and-after drawings.
- Every work story.
- The Family Quest writing.
- "I create systems. Then I scale them."
- The honest labels about made-up data and estimates.
- Back and reload work, links can be shared, focus outlines are clear, and nothing scrolls sideways at 320px.
