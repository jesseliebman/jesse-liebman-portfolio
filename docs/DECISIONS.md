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
- Update (2026-12-24): The new QueryForge is live. Current counts are in `src/content.ts`, where tests hold them, and are no longer repeated here.

## ADR-006: Light theme only, system fonts
- The font part was replaced by ADR-007. The site is still light only.
- Fast, private (no font requests), and consistent with QueryForge. Dark mode is a later enhancement.

## ADR-007: Case studies start with the short version
- The first format was ten numbered sections with two tables, the same shape as an internal spec. The readers are recruiters and hiring managers, and most of them decide in under a minute.
- Every study now has the same order: the short version with its so-what, where it comes from, one thing to press, the calls I made and what they cost, what I got wrong first, where AI stopped, how it was tested with its gaps, what's next. Test counts are still there, near the end.
- The thing to press uses native `details` elements that share a name. The site still ships no JavaScript.
- ProductFoundry and Capability Atlas are told as a first version and a new design, because only the first versions are live. Each page says so, and its demo button says "Open the first version". Change both lines when the new designs ship.
- The whole site takes the family look, with Overpass bundled under the SIL Open Font License. This replaces ADR-006's system fonts. No request leaves the site.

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

## ADR-010: The build that passed the tests is the one that gets published
- The deploy workflow used to run the unit tests only. Browser tests in a separate workflow could fail without stopping it.
- Now one job checks, builds, runs the browser tests on that build, and uploads it. A second job publishes it, and is the only one allowed to.
- Rejected: deploying after the CI workflow finishes, which builds twice and publishes the build nobody tested.
- Cost: a slower release. The steps are also written out in both `ci.yml` and `deploy.yml`, so a test checks that they match.
- Playwright is pinned to an exact version, because each version needs its own browser.

## ADR-011: Share pictures are type and color, drawn by a script
- A screenshot of an app is out of date as soon as the app changes. The headline and the product's color last longer.
- `npm run share` draws them from the headlines on the site. It is run by hand and the pictures are committed, so the build stays the same on every machine.

## ADR-012: All rights reserved, not open source
- The apps and this site are here to show the work, not to be reused. No open-source license is offered in any of the four repositories.
- `LICENSE` says so, and `package.json` says `UNLICENSED`, npm's word for no license granted.
- The Overpass and Source Serif fonts and the npm libraries keep their own licenses.

## Type with three jobs, a walkthrough, and fresh files

- Overpass is for reading and pressing. Source Serif italic is for quiet lines and the line to remember. White on the project's colour marks the words in a headline that carry the point. One font for everything read as flat.
- Every style, script and picture has a stamp of its contents in its address. GitHub Pages lets a browser keep a file for ten minutes, so a new page could be shown with old styles. A test holds this.
- Family Quest runs inside a page here. "Start the demo" opens it over the whole window with a four-step walkthrough beside it, because a phone-sized frame hid the buttons the steps asked for. Each step opens its own screen in the app by address (`#/today?try=bedtime`, `#/rewards?try=prize`, `#/calm?try=1`, `#/today?try=helper`), so those addresses have to keep working. `try` tells the demo to bring the next button into view, because the first job and "Stop preview" used to be off the screen. The page lists the steps only for a browser without scripts: read beforehand, they were a wall of instructions. The homepage links only to this page, because the demo alone doesn't say what to press. It is the only thing on the site from another host, and nothing is asked of that host until the visitor presses "Start the demo". A test holds that too. Without scripts, the button opens the demo at its own address.
- Each app ends with the other two apps, by the question each one answers, and a way back to this site.

## Lines that make sense to a stranger

- Five homepage lines had been cut until only somebody who knew the story could follow them. Each now says what happened. So the sentence under a heading may take two lines on a phone, and the word limit went from 335 to 375.
- The advice not to use AI sits under How I work, right after "I decide what's worth building", because it shows that line. As a row under the numbered rules it read like a fifth rule in the wrong layout. It stays out of Systems I scaled, because nothing was built.
- Each case study says near the top what I chose, what AI drafted, and that the app is rule-based. It used to be inside a closed section.
- The QueryForge study used to stop at "Now the ads win." The app goes on to say that a Season Pass is paid up front, so paying isn't the same as playing. The page now does too, and the live-app test checks all three results. The app now also takes the prepaid passes out, and the TV show leads among free players, 18% to 10%. That sits in the same catch, not in a fourth choice, because the page is about one question with three answers. The live-app test checks it.
- The QueryForge study no longer gives test or criteria counts. They were kept by hand and went out of date every time the app changed.
- On a phone the menu is one row of four, two short lines each. It took 169px and now takes less than 110, with every link still showing.

## Stories on the homepage, and stories with a page

- "Four sites, one set of numbers" has a page, because it is the best evidence of building a team and had nothing to open. From Memorial Day through Cyber Week, affiliate revenue is written as 5.3 times the year before, and never as 530%. The story says that more people were shopping online and what I picked. It isn't credited to the team, which was hired the next spring.
- Its picture is a drawing with no values in it, and says so.
- The budget tool had a row and no page at first. It was the only system without a story, so now it has one. My part was keeping the team on one job. The row and the page say nothing about product decisions, the page says who did the math, and it leaves out the budget size and the savings, because neither is confirmed.
- Family Quest says how it is used at home, what I chose and that AI built the code. These two are sentences, not labels, so they may take two lines on a laptop and four on a phone, and the word limit went from 375 to 455, then 458 when the budget tool got its link.

## The second launch is a partner pilot

- QueryForge's movie is gone. Its place went to a pilot with a partner, where data comes in as a PDF, a CSV and a query result, and goes out as two versions. The card's number and the picture changed with the app's data, and the study now tells that part.
- What is kept off the partner's copy is told as something the demo does.
- The live-app test opens the pilot and checks that the partner's copy never mentions ad spend, and that the inside version does.

## QueryForge is about the whole job

- The card and case study used to be about choosing what "stick around" means. That is one check inside the real capability, which is pulling separate sources together, saying what can't be matched, and reporting it. The app was rebuilt around that, and so were these.
- The story says what kind of problem it was, without the employer or any real number.
- The study says it is tested in Chrome, Firefox and WebKit, because the app's own cross-browser run passed for this version. Safari itself and real phones are still listed as gaps.
- This has to go live the same day as the new QueryForge. Merge QueryForge first, then this. Before then, `LIVE_APPS=1 QUERYFORGE_URL=<a local copy>` checks the two together.
- A long story gets small headings ("## " in the content), and its first paragraph is larger. Inside closed sections the text is a size smaller, and lists have rules between items. About 3,600 characters used to share one size and weight.

## Each system is drawn before and after

- "Systems I scaled" was five rows of text, so the change each one made had to be read. Each row now has a small drawing: gray is before, color is after. The sentence beside it still says it in words, and the drawing has a description for a screen reader. No words were added to the page, and its word limit is the same.
- They show only what the site already said: about 20 partners on one report, budgets by feel and then Monday meetings, 15 to 30 minutes and then about 2 on one scale, one person's notes and then three assistants, 5 products and then the 2 or 3 that sold out. Tests hold the counts and the scale.
- The ProductFoundry and Capability Atlas studies no longer count the new design's tests, for the reason QueryForge's doesn't: the numbers were already out of date. The first versions are finished, so theirs stay.
- The Atlas study says a new document waits for a person to approve it. The app has done that since December 24, and the page never said so.

## Capability Atlas is about a team people couldn't see

- The app's front page was rebuilt, so the card, the study, its picture and its share picture were too. The mattress story is gone from all of them, and a ferry company that replaced it for a day never got here. The study talks only about the version its button opens, so the first version's link and test counts are gone too.
- The story says what kind of problem it was. The files on the page are the app's made-up ones.
- The app was rebuilt again. It's now about sorting what a team knows by what people ask, not about one disagreement, so the card, the choices, the decisions and the picture follow.
- It claims no time saved and no faster onboarding, because neither has been seen. A test holds that line.
- "One person's head, written down" no longer says Atlas came from the same problem. It came from a different one.

## ProductFoundry is about the ads

- The app was rebuilt around a job I did: a sheet with everything but the words, screenshots into text, a first pass, questions, and a proposal to test. The card and case study now tell that, in the order it happened. The employer, the size of the sheet and every real number are left out.
- The setup story stays, as where the earlier version came from. That version is still online, and the study links to it.
- This has to go live the same day as the new ProductFoundry. Merge ProductFoundry first, then this.

## One read-through after several changes at once

- The homepage says "Real apps, made-up numbers." under the heading, before the first number, instead of after the last card. It took the place of "Three work questions, three demos." The words that make the clothing email and the trial rule clear to a stranger were paid for by that cut, so the limit is still 458.
- Two stories said the same thing twice on one page: the minutes in "Reading every ad", and what is lost when somebody leaves. Each says it once now, and a test holds that.
- The ProductFoundry study no longer counts the first version's tests. The page links to the second version as "the earlier version", so the counts read as if they were about that one. This replaces the line above that kept them.
- Its trends are in the app's order, so the open one is no longer the one that falls apart.
- In the Family Quest walkthrough, what Nana can check off depends on the day, so the step says the rule and not what today shows.
- The live-app checks cover ProductFoundry and Capability Atlas too, and that each app links to the other two by the homepage's questions. A failure there can mean the app is behind, not this site.
- At work, how each ad did was in a dashboard, not in the sheet. The ProductFoundry study and the ad story both say so. The app keeps its own made-up sheet.
- The budget tool was at "a large company", not "a much bigger company", which left a stranger asking bigger than what.
- All three apps were released again the same day. ProductFoundry now says how likely luck is, so that gap is gone from its study. The Atlas study uses the app's new line about the coupon stores, and a new picture.

## More than nine in ten is about the trial and the setup

- The figure is for people who finished the free trial and the setup. The homepage, the page on where I learned this and the ProductFoundry study all say that, and a test holds it. This replaces the earlier entry, which said the trial alone.
- The page on where I learned this also says that only about one in five got that far, as an estimate.
- The ad story gives its estimate for one ad and no total for all of them.

## Two lines that say more

- "What four jobs taught me" didn't say which jobs. "How I work" now opens with the kinds of work, so a visitor knows why the stories cover email, reporting, ads and apps. It is a sentence, not a label, so it may take two lines on a phone.
- The QueryForge study tells its most useful mistake: an early version left out the part of the question it couldn't answer and called the result trusted. It's in that repo's decisions, ADR-021 and ADR-022. It replaces a line about changing the made-up company.

## Fact and wording corrections

- Jesse went through the results one at a time and approved new wording for the homepage, five stories and the three case studies. The tests hold the new words.
- The stories now say who used each thing. The marketing team used the budget tool for its Monday meetings. I was the only one who used the three assistants, and I checked every result from the ad system myself.
- The QueryForge and Capability Atlas studies open with the general problem. This replaces the lines above that say each story is told as it happened.
- Lines that still said the old thing, or pointed at a paragraph that was replaced, were changed to match on the homepage, two stories and two case studies.
- The homepage says "plus my check" after the ad system's 2 minutes, as the story does. That line may now take two lines on a laptop, like the budget tool's, and "plus my check" stays together on one line.
- The Family Quest line on who chose what now takes two lines on a laptop, which the entry above already allows.
- Rejected: cutting other homepage lines to make room.
- Cost: the first corrections took the homepage from 458 words to 461, so Jesse raised its limit from 458 to 461. With the matching changes it was still 461.

## The strongest proof comes first

- The first screen led with a report from 2008. It now leads with the mattress review sites as a before and after. The 21 days to 3 card, with its button, moved to How I work as where it started.
- Affiliate revenue is written as 5.3 times the year before. The dates, the online shopping surge and the August start sit right under it. The page says what happened, not that the report caused it, and the hiring comes after the revenue because it did.
- "I hired five people" was chosen over "a team of six", which is only right if you count Jesse.
- ProductFoundry is the first app and shows the flip: one ad changes which kind of ad wins. QueryForge shows both stores, because one store alone didn't show that they disagree. Both are small tables. Rejected: rows of dots, which would have been four rows deep on a phone.
- The new lines had to fit the word limit, which is 461. Out went the line under each app's question, the line listing kinds of work, "Global enterprise company" (now "Global company"), "1 to 10" on the homepage, and every separate "Read the story". A story now opens from its headline. Cost: an app card says less about what the app does before you open it.
- On a phone the page went from 5,739px to under 5,000 at 345px. Each drawing sits beside the place it came from, at three quarters of its size, and the Family Quest picture is smaller. A test holds the height.
- On a phone the menu stays in one row while you scroll. Rejected: keeping the whole header, which takes 103px of a 740px screen. Case studies and stories keep their old header. Firefox can leave a link you tab back to partly under the menu, so a few lines of script bring it out.
- The contact is still LinkedIn only, by choice, so the test that bans an email link stays.

## Two case studies are told as a kind of problem

- QueryForge and Capability Atlas used to tell where they came from as a sequence of events. Each now says what kind of problem it solves in a short opening, and lets the demo carry the detail.
- Their short versions and the Atlas picture follow the same rule, and a test holds the words. The study's answer for one file, and one live-app check, also follow the apps released on December 25.
- Rejected: changing the apps or the two headlines. The headlines say the problem each demo is about.
- Cost: the stories are less vivid, and the Atlas one is short.

## The proof on the first screen is a picture

- 5.3 times is the strongest story, so it stays on the first screen. One gray square is the year before, and 5.3 green squares are 2020, drawn to scale. Then the number, one line and a button.
- The line reads "5.3x the previous year." Jesse picked those words. The story page and the mattress row still say "5.3 times".
- It works the way the 21 days to 3 card does: you see it before you read it.
- The button says "See the system I built", which ties the number to "I create systems." "Pandemic shopping + Google tailwinds" sits right under the number, small, gray and italic, so it doesn't read as if the system did it alone. Jesse picked those words. They replaced "Online shopping surged that season.", which said the first half already. The first draft said "headwinds", but Google was helping. The story page says so, and that Google has changed how it ranks reviews since. Google announced the first of those changes in April 2021.
- Rejected: four versions made of words (every fact in a box, one big number, a before and after, a short story), because each one had to be worked out. Also rejected: putting the 21 days back on top, which buries the best story.
- The exact dates, the August start, the partners and the hiring are on the story page, and a test holds them there.
- Cost: the first screen doesn't say what the system was until you press the button.

## The title reads as one line

- "Sr. Technical Product Manager | Data & AI Tools" is one line on a laptop. Jesse picked the words, including the capital T, which is the one exception to sentence case.
- It's 47 characters, too long for a phone at a readable size, so there it breaks where the bar is and the bar goes away. Rejected: shrinking it to fit, which would have gone below 15px.

## The career page

- Eight jobs, each with a title, a kind of company, years and one line about it. It is linked from the first screen. A test holds the titles, which job is marked, and that every job has the same shape.
- Update (2026-12-26): it's laid out like the past work on the homepage. Years and kind of company are on the left, the job is on the right, and the title is the one bold thing in a row. A test holds the match. Rejected: the first layout, three tight columns that fit all eight jobs on one laptop screen, because it was hard to read. Also rejected: drawings, because only three jobs had a story to draw then. Cost: on a laptop you now scroll to see the oldest jobs.
- The titles are the ones on Jesse's résumé. "Director" and "Interim General Manager" didn't match it, so somebody comparing the two would have wondered. The interim role is in the travel site's line. Cost: two titles are long, and wrap on a phone.
- Every story has one name, in the same words on the homepage, the career page, its own page and the button that leads to it. The names all start with "How" and say what happened. Rejected: "A line everyone could see" and "Experts in our own voice", which only made sense if you'd read the story. Companies are described the same way in both lists, and a multiple is always written like 2.5x. A test holds all three. Jesse picked "How we raised our domain authority" and "How I made data digestible and pretty". Domain authority is a technical term, so its story explains it. Cost: headlines such as "Four sites, one set of numbers" are gone.
- Every job has one link to one story. The links had come out, because three jobs had one or two and five had none, so the list felt broken up. Now five new stories fill the gaps. Rejected: two links on the channel job. It links to the ad story, which matches its line, and the current job's story links to the onboarding one. Cost: each job is a line taller, so the laptop limit went from 1,400px to 1,600px.
- Update (2026-12-26): the five new stories are on the homepage too, because Jesse asked for them there. They're under "More stories", by name only, below the five that have a drawing. Like every story in that list, the link at the top of each goes back to it. The button at the end still goes to the career page. Rejected: raising the 461-word and 5,000px limits, and giving each new story a drawing and a line, which would have added far more height than the page has.
- What came out to make room: the second "My career" link, under How I work. Five lines are shorter: the budget tool, the clothing email, the daily data rating, the agency, and the interview. Cost: the homepage no longer says budgets ran on feel or that the tool was used on Mondays, that the email featured slow sellers, or that the head of content asked for the ratings. Their stories do. Rows are also a little closer together on a phone.
- The current job's story leaves out how many pages the wiki has and how many of AI's suggestions were accepted. Jesse chose to keep it vague.
- The travel site story is about a mistake: not asking what number would count as a win. Rejected: ending on the numbers climbing, because that isn't how it ended.
- The vitamin story says domain authority rose in 30 days and revenue in 60, and that Jesse doesn't know how much of the revenue came from search. The influencer story says another person helped, and that the $1.5 million came from clients who renewed.
- Only the current job is marked as a product job, because it is the first with a formal product title. The travel site's line says what Jesse decided there as interim general manager.
- A result goes in only once Jesse confirms it. The current job has none, and says it's the first with product in the title. Rejected: filling the gap with a line from a résumé.
- The kinds of company are broad on purpose, because a narrow one beside a year can point at a single company.
- Job titles are written the way titles are, with capitals. That widens the one exception to sentence case.
- The synthetic-data note isn't on this page, for the reason it isn't on the stories: they are about real jobs and show no made-up data. The test now says so.
- No résumé download and no email. A résumé names every company the site leaves out.
- Cost: on a phone, "My career" sits on its own line under the two buttons in the first screen.

## What the stories say about use, checking and what isn't known

- The budget story says what the marketing team used the tool for, and that I don't know which moves happened because of it. Rejected: naming one move, because I wasn't in the meetings.
- The ad story says the main thing the system got wrong, and what I did about it.
- The Family Quest page says the kids refused nothing, and why. Rejected: looking for a refusal to make a better story.
- The ProductFoundry and QueryForge studies no longer say how an employer's systems were set up. A test holds the words. Cost: a little less detail about how the work was done.

## The case studies match the apps again, and show more without a press

- **The first mistake and the most important gap are open on every case study.** The rest of each is one press away. They used to be closed, so somebody in a hurry never saw them. This replaces the part of ADR-007's layout that folded both. Rejected: opening all of them, which would push the last sections far down a phone. Cost: each page is longer before anybody presses anything.
- **ProductFoundry's verdicts are the app's.** "It holds up" is now "Worth testing", and the page says only two ads ran both ways. "Change one thing in the test" now gives the app's own example, which adds one word.
- **The test of a real AI has its own section.** The plan was to show one of its mistakes. It made none in 50 ads, so the page says that and shows what the app's own rules missed instead: 8 ads had words cut off, and the rules flagged 4. Rejected: calling a hard ad a mistake. It also says why 50 out of 50 isn't proof. Cost: the page is about 500px longer.
- **QueryForge links to two places for "Same players, opposite winner".** That question and the typed questions are back in the current app, so the first link goes there and the second to the earlier version. Rejected: only the earlier version, whose own label sends people to the current screen.
- **Capability Atlas links to its second version again.** A test kept older versions off the page. It now allows two links, to the question box and to the new document that fills a gap, because the app links to the same two. The page says it's an earlier version with a different made-up company. The first version stays off. Cost: a visitor changes company halfway.
- **The $2.5 million is the admin's number.** The message is confirmed, but whether the figure was right isn't. So the number stays, with a line that says whose it is and that I can't vouch for it. Rejected: cutting it, because the message did say it.
- **The homepage footer says what is true of a visit.** No app calls an AI model while somebody uses it. "Where one plays a part, it's simulated" stopped being true: AI prepared QueryForge's queries, and one test shows a real model's saved answers. The footer was also cut, so the phone homepage stays under 5,000px with the career links on it. Rejected: raising that limit. Cost: it no longer says that ProductFoundry's AI is simulated, but the app and its case study both do.
- **QueryForge says "the real one", not "the one I use at work".** Jesse asked for it to be vaguer. Rejected: taking the lines out, because they say how the demo differs from the real one. Cost: a reader isn't told it's in use at a job.
- **Who would own each app, and what it would cost to keep going, is an open question** on every page until Jesse answers it.
- The Atlas line on how it was tested is shorter ("whatever the number was" is gone), so it fits one line now that it shows without a press.
- The app pictures were taken again from the live apps. No headline changed, so the share pictures didn't either.

## One way to say 5.3x

- The homepage card said "2020" and the row said "2019's affiliate revenue", which both read as a full year. The figure covers Memorial Day to Cyber Week, as the story always said. The card now gives those dates too.
- The card and the story both say "5.3x the previous year", the words Jesse picked for the card. This replaces the line above that kept "5.3 times" on the story and the row.
- The row no longer repeats the figure. It says what the system was and who came after, which is what its drawing shows. So the homepage says the figure once, with the pandemic and Google right under it. A test holds this.
- The story now names the pandemic, as the card does, and says what affiliate revenue is. Its heading says "one set of numbers", like its title.
- The labels beside the drawings all name a kind of company: "Mattress review company" and "Large company" replace "Mattress reviews" and "A large company".
- Rejected: the figure, its dates and what helped in the row as well, and a longer row about the 20 partners. Both put the homepage over its 5,000px limit on a phone.
- Cost: the row doesn't give a result any more, and the card's label is two lines.
- The story says who called me the experiment and why: leadership, because the role and department were new. It also says the old format was my boss's report and template. Jesse confirmed both. Before, "they" read as the partners, and "the old format" had nothing before it. Cost: two more sentences.

## A phone gets a quieter version of the same pages

- Jesse said the site looks great on a laptop and falls apart on a phone: too much text, and sizes and colors that keep changing. The phone homepage had 18 type styles and all 542 words at once. Up to 480px it now has one typeface, four sizes (28, 22, 18 and 16) and about 350 words before you press anything. Laptop pages didn't change.
- **Color.** The phone homepage is ink, gray, bone and yellow. On a laptop the product colors sit side by side. On a phone they arrive one after another, so each one now starts on its own page. Cost: the three app cards look alike on a phone.
- **Text that waits behind a button:** each app's one result, how the family uses Family Quest, and the calls after the first on a case study. Without scripts, all of it shows. Case studies had no script before, and now have one small one.
- **Text a phone leaves out:** the line under each story's name and under each rule in How I work. The stories and "Where I learned this" tell the same things. This replaces "nothing is hidden on a phone" in the design system.
- The menu labels stay at 15px, because at 16 they spill out of their boxes.
- Rejected: folding "More stories", because Jesse asked for those on the homepage. Also rejected: cutting the stories themselves, because somebody who opens one came to read it.
- Cost: somebody on a phone who presses nothing doesn't see that one ad changes the answer, or how much time AI saved.
- Tests hold the sizes, the typeface, the word count, the buttons, and that a laptop shows everything.
