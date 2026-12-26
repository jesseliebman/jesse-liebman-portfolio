/**
 * All site copy lives here as typed data. Rendering code contains no prose.
 * Rule: a link is rendered only if its URL is set. Unset means "not live yet" and the UI says so.
 */

export type ProjectStatus = "mvp-built" | "in-progress" | "planned";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  status: ProjectStatus;
  accent: string;
  demoUrl: string | null;
  repoUrl: string;
  caseStudy: boolean;
  proves: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface Choice {
  label: string;
  answer: string;
  note: string;
  /** What somebody really saw, or where it was written. */
  seen?: string;
  /** The caution that has to be read with the answer. */
  then?: string;
  /** Shown as dots out of ten. */
  tens?: { label: string; n: number }[];
}

/** One shape for every case study: the short version first, something to press, then the detail for whoever wants it. */
export interface CaseStudy {
  slug: string;
  title: string;
  headline: string;
  /** The part of the headline that is knocked out in the project's colour. */
  payoff: string;
  oneLiner: string;
  /** What I decided, what AI drafted, and what runs inside. Shown near the top. */
  role: string;
  company: string;
  status: string;
  /** Where the earlier version still runs, and the sentence that links to it. */
  earlier?: { text: string; url: string };
  demoLabel: string;
  /** Something more to try, in the app or in its earlier version. Shown under the choices. */
  also?: { intro: string; links: { label: string; url: string }[] };
  /** A test of a real AI model, with what it can't tell you. */
  aiTest?: { title: string; measured: string; result: string; mistake: string; limit: string; label: string; url: string };
  short: { problem: string; did: string; soWhat: string };
  story: string[];
  tryIt: { title: string; intro: string; choices: Choice[] };
  picture: { file: string; alt: string; caption: string };
  calls: { call: string; why: string; passed: string; cost: string }[];
  learned: { before: string; after: string }[];
  ai: { helped: string; kept: string; inside: string };
  /** The first gap is the most important one, and it shows without a press. */
  proof: { plain: string; facts: string[]; gaps: string[] };
  next: string;
  /** Who would own this at work, and what it would cost to keep going. */
  owner: string;
}

export interface Site {
  name: string;
  title: string;
  description: string;
  thesis: string;
  intro: string[];
  pillars: Principle[];
  principles: Principle[];
  projects: Project[];
  links: { label: string; url: string }[];
  dataNote: string;
  caseStudies: CaseStudy[];
}

export const site: Site = {
  name: "Jesse Liebman",
  title: "Technical Product Leader | AI Product Development | Decision Systems",
  description:
    "Portfolio of Jesse Liebman, Sr. Technical Product Manager. Three independent demo apps built with synthetic data, plus case studies.",
  thesis:
    "Strong product judgment plus AI-assisted technical execution produces software that is reliable, usable, and honest about its limits.",
  intro: [
    "I build products that turn complex problems into clear decisions and practical solutions. My work combines product strategy, technical execution, and AI-assisted development to move ideas from discovery through working software.",
    "I'm a Sr. Technical Product Manager. This portfolio is three small applications that I specified, built with AI assistance, tested, and documented. Each one is a working demo, not a mockup, and each is built so you can inspect how it was decided as well as how it looks.",
  ],
  pillars: [
    { title: "Product leadership", body: "Turning ambiguous business problems into clear product direction." },
    { title: "Technical fluency", body: "Understanding the systems, data, and architecture behind product decisions." },
    { title: "AI-enabled execution", body: "Using AI tools to prototype, implement, test, and iterate on working solutions." },
  ],
  principles: [
    {
      title: "Trust is a feature",
      body: "Outputs show their definitions, assumptions, and checks. When something can't be answered reliably, the product says so.",
    },
    {
      title: "Narrow and finished",
      body: "Each app has one hero flow that works end to end, with acceptance criteria written before building.",
    },
    {
      title: "Decisions on the record",
      body: "Tradeoffs are written down when they are made, so the reasoning is reviewable and not reconstructed later.",
    },
  ],
  projects: [
    {
      slug: "queryforge",
      name: "QueryForge",
      tagline: "Find out what your data can prove, and what it can't.",
      summary:
        "A made-up media company can see who clicks through to a store, and what the stores sold. Nobody can match the two. It works out what can be matched, writes the queries, checks what comes back and drafts the report.",
      status: "mvp-built",
      accent: "#0a47ad",
      demoUrl: "https://jesseliebman.github.io/queryforge/",
      repoUrl: "https://github.com/jesseliebman/queryforge",
      caseStudy: true,
      proves: "Turning sources that were never meant to fit into one report people can trust, and doing it again for the next report.",
    },
    {
      slug: "productfoundry-ai",
      name: "ProductFoundry",
      tagline: "Find out which ad words work, then test what you learn.",
      summary:
        "The sheet has everything except what the ads say. Turn the screenshots into text, find what's broken, see which ads do better, and propose a test. A simulated AI helps along the way. You decide.",
      status: "mvp-built",
      accent: "#12382b",
      demoUrl: "https://jesseliebman.github.io/productfoundry-ai/",
      repoUrl: "https://github.com/jesseliebman/productfoundry-ai",
      caseStudy: true,
      proves: "Turning something nobody could search into something a team can act on.",
    },
    {
      slug: "capability-atlas",
      name: "Capability Atlas",
      tagline: "Show people what a team can do, where it stops and who to ask.",
      summary:
        "People ask what a team does, and all it has is a page of links. Sort a pile of files by what people ask, and end with a menu.",
      status: "mvp-built",
      accent: "#a82e18",
      demoUrl: "https://jesseliebman.github.io/capability-atlas/",
      repoUrl: "https://github.com/jesseliebman/capability-atlas",
      caseStudy: true,
      proves: "Making what a team can do clear to people who have never worked with it.",
    },
  ],
  links: [
    { label: "GitHub", url: "https://github.com/jesseliebman" },
    { label: "Portfolio source", url: "https://github.com/jesseliebman/jesse-liebman-portfolio" },
  ],
  dataNote:
    "Every project here uses a fictional scenario and synthetic data, and was built from scratch. No employer code, data, documents, or branding is used. These are demonstrations, not products offered or endorsed by my employers.",
  caseStudies: [
    {
      slug: "queryforge",
      title: "QueryForge",
      headline: "We saw the clicks. We saw the sales. We couldn't connect them.",
      payoff: "We couldn't connect them.",
      oneLiner: "Find out what your data can prove, and what it can't.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based.",
      company: "Moosetail Media, made up. It has a game coming out, and a pilot with a partner.",
      status: "The live demo is the version on this page.",
      demoLabel: "Open QueryForge",
      also: {
        intro: "Same players, opposite winner. The app also asks which players stay, and the winner changes with what \"stay\" means. You can type your own question there. An earlier version is only about that.",
        links: [
          { label: "See which players stay", url: "https://jesseliebman.github.io/queryforge/#step=stay" },
          { label: "Open the earlier version", url: "https://jesseliebman.github.io/queryforge/second-version/" },
        ],
      },
      short: {
        problem: "People clicked through to a store. Sales came back. Nobody could match the two.",
        did: "I built a way to pull the sources together, check them and report on them. I didn't have to write the SQL.",
        soWhat: "You know what you can trust before it goes in the slide. And the next report doesn't start from zero.",
      },
      story: [
        "I've had to report on numbers from sources that don't share a common ID. You can compare the totals, but you can't match them person by person. I wanted a tool that says which is which.",
        "> The sale itself is a black box for any company that sells through somebody else's store.",
        "## What I built",
        "A way to work with what I do have. It works out what can be matched and what can't. It gives me the queries, and I paste them in. It watches for the download, checks it, and puts the report together. It even helps me draft the email. I didn't write any of the queries or the scripts.",
        "## Why every query gets checked",
        "The first time I had SQL credentials, my very first query was `SELECT *`. The database admin pinged me in a nanosecond: that could cost $2.5 million to run, you need a `LIMIT`. That was the admin's number, and I can't vouch for it. I believed it, though. So nothing here gets handed over until it's been checked.",
        "## Every report is different",
        "The next report always has different sources. The process should stay the same.",
        "Then people see a report and want more. One team has an export to add. Another wants its own version. It's a one-off, so it can't wait for somebody to build a dashboard.",
        "## What the demo does with that",
        "It opens on the answer: one store gets the most clicks, and another gets the most pre-orders. How the report was made is one press behind that. If the report is worth keeping, it writes the brief for the team who would build it properly.",
        "Then there's a pilot with a partner. Three files land and one is wrong, and you have to catch it. You get two versions of the same page: one to send the partner, with the ad spend left out, and one that stays inside.",
      ],
      tryIt: {
        title: "Somebody clicks through to a store. What can you know?",
        intro: "The first one is open. Now press the last.",
        choices: [
          { label: "Which ad did they come from?", answer: "You can match that.", note: "The website and the ad tracking both know the visitor. That's a real match." },
          { label: "Do clicks and sales agree?", answer: "Only in total.", tens: [{ label: "Clicks that went to Cometcart", n: 5 }, { label: "Pre-orders that came from Cometcart", n: 3 }], note: "They don't. Cometcart gets the most clicks, and another store gets the most pre-orders. You can line them up by store. You can't line them up by person." },
          { label: "Which ad sold the most?", answer: "This data can't tell you.", note: "The stores send one total a day. No name, no click, no ad. Any tool that answers this one is guessing.", then: "So QueryForge says no, and says why." },
        ],
      },
      picture: { file: "queryforge.jpg", alt: "A QueryForge report: Cometcart gets the most clicks, 52%, and Lanternshop gets the most pre-orders, 49%.", caption: "Press any number to see where it came from. Made-up company, made-up numbers." },
      calls: [
        { call: "Say what can't be matched.", why: "Pre-orders come with no click attached. The report says so.", passed: "Guessing which ad sold them", cost: "A less exciting answer" },
        { call: "Let a person run the queries.", why: "It works without a login to the database.", passed: "Plugging it straight in", cost: "One paste, one download" },
        { call: "Stop when a check fails.", why: "Old file? Missing day? Then there's no report.", passed: "A report with a warning on it", cost: "Sometimes a second run" },
        { call: "Mark what stays inside.", why: "Every number made from it is kept off the partner's copy, and the email is checked too.", passed: "Trusting memory", cost: "Two versions to look at" },
      ],
      learned: [
        { before: "I showed one small piece.", after: "The first demo was all about what \"stick around\" means. That's one check inside the real job. So I rebuilt it to show the whole job, and that check is now one screen in it." },
        { before: "I ran the same launch twice.", after: "I'd swapped the game for a movie and kept the same kind of report. What really changes is where the data comes from and who reads it. So now it's a pilot with a partner." },
        { before: "Right number, wrong question.", after: "An early version was asked for results by country, which it didn't have. It skipped that word, gave the overall number and marked it as trusted. So it was changed to stop and name the word it didn't know." },
      ],
      ai: {
        helped: "It drafted the code, the queries, the tests and the write-ups. Nothing stayed until it had been run and checked.",
        kept: "What a number means, what the report leads with, and who gets it.",
        inside: "There's no AI model inside the demo. The queries and the emails were prepared ahead. In the one I use at work, AI writes the queries and I run them.",
      },
      proof: {
        plain: "If the file is old, cut short or a day behind, you don't get a report. Try to break it and see.",
        facts: [
          "Every rule it has to follow is written down, numbered and testable.",
          "The report's numbers are tested against a second count that doesn't use the queries.",
          "End-to-end tests use it the way a person would, in a real browser: copying, running, downloading and handing the file back, on a narrow screen too.",
          "The game and the pilot don't share a single table or query, and the same checks catch the bad files in both.",
          "The database is a real one, and it runs in your browser. The partner's PDF is a real PDF, and it gets read there too.",
        ],
        gaps: [
          "I'm the only one who runs the real one so far. I built it so others could run it, but nobody has tried yet. A colleague would need access before they could.",
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "The one I use at work watches my downloads folder. A web page can't do that, so in the demo you hand it the file.",
        ],
      },
      next: "Have somebody else run it, start to finish, without me.",
      owner: "Who would own this at work, and what it would cost to keep going, is an open question, and the app's own build brief marks both \"to be decided\".",
    },
    {
      slug: "productfoundry-ai",
      title: "ProductFoundry",
      headline: "We knew which ad won. Nobody knew what it said.",
      payoff: "Nobody knew what it said.",
      oneLiner: "Find out which ad words work, then test what you learn.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based, and the AI in it is simulated. A real one was tested separately, on 50 made-up ads.",
      company: "Larder, made up. A recipe app that runs ads for its own classes and kitchen gear.",
      status: "The live demo is the version on this page.",
      earlier: { text: "The earlier version, about why people quit setup, is still there too.", url: "https://jesseliebman.github.io/productfoundry-ai/second-version/" },
      demoLabel: "Open ProductFoundry",
      aiTest: {
        title: "Can a real AI read the ads?",
        measured: "A real AI read 50 made-up ads. Did it copy the headline, text and button exactly, make anything up, and know what kind of ad it was? The pass mark was written down first.",
        result: "50 of 50 right on every count. A second run gave the same answers.",
        mistake: "The AI made none, so there isn't one to show. The app's own rules missed something, though: 8 ads had words cut off, and the rules flagged 4.",
        limit: "50 is a small test. It could still get as many as 1 in 14 wrong. A script drew the ads, so they're cleaner than real ones. And Claude, an AI, wrote the ads and the scoring, then took the test.",
        label: "See the whole test",
        url: "https://jesseliebman.github.io/productfoundry-ai/ai-test/",
      },
      short: {
        problem: "One big sheet listed our ads. How they did was in a dashboard. What they said was in screenshots.",
        did: "I built an agent that turned the screenshots into text, checked every ad and answered questions about how they did.",
        soWhat: "You find out what's broken, and you test new words for a reason.",
      },
      story: [
        "At a global enterprise company, we had a spreadsheet with a row for every ad. It had all the details, and links out to two separate systems where the content lived. How each ad did was in a dashboard. What it said was a screenshot.",
        "So you couldn't use the numbers to fix the words. You couldn't compare the words to anything.",
        "> The one thing we needed to change was stuck in an image.",
        "## The first pass",
        "I built an agent that turned the images into text. Then I ran every ad through our standards. Many had problems that got them cut off, or kept them from showing. Some weren't running at all, and we never knew.",
        "## Then I could ask",
        "I connected our database to the agent, so it could pull how each ad was doing. I asked it about trends, and that helped me build the report. The report became a proposal: rewrite the words, test them, and have the numbers behind every change.",
        "## What came before it",
        "The earlier version of this app asked why people quit setup. I once worked on software for people who sell online. I built the setup, and it was a labyrinth. But of the folks who finished the free trial and the setup, more than nine in ten became customers.",
      ],
      tryIt: {
        title: "Which ads do better?",
        intro: "Pick one. One of them falls apart.",
        choices: [
          { label: "Ads that say \"you\"", answer: "Worth testing.", seen: "Two ads ran with both headlines.", note: "The one that says \"you\" won each time. It's the fairest comparison in the demo, but it's only two ads." },
          { label: "Ads with a deadline", answer: "It falls apart.", seen: "37 clicks for every 1,000 views. All the others got 17.", note: "One holiday ad did that alone. Take it out and it's 14 against 17." },
          { label: "Ads with a rating", answer: "It isn't proven.", seen: "They got twice the signups for every click.", note: "No ad ran both with a rating and without one. Better products get better ratings, so it may be the product, not the words." },
        ],
      },
      picture: { file: "productfoundry-ai.jpg", alt: "ProductFoundry after the first pass: the sheet said all 14 ads were live, but three are cut off, one isn't showing and one never ran.", caption: "5 had a problem, and nobody knew. Made-up company, made-up numbers." },
      calls: [
        { call: "Text first, questions second.", why: "Nothing can compare words that are stuck in an image.", passed: "Asking AI to pick", cost: "A step before the fun part" },
        { call: "Same rules for every ad.", why: "A rule counts the letters. It doesn't get tired by the last ad.", passed: "Checking by eye", cost: "Rules to write first" },
        { call: "Take out the biggest one.", why: "One great week can make a bad idea look good. The AI falls for it on purpose. Then the app asks why that ad worked.", passed: "Trusting the average", cost: "A less exciting chart" },
        { call: "Change one thing in the test.", why: "If the headline and the text both change, you can't say which one worked. In the app, \"Save 20% on a knife set\" becomes \"You save 20% on a knife set\".", passed: "Rewriting it all at once", cost: "It's slower" },
      ],
      learned: [
        { before: "I made it about why people quit setup.", after: "I once built a setup that was a labyrinth, so I knew the problem. But it didn't show the work I've done with AI. So I rebuilt it." },
        { before: "I made it about AI mistakes.", after: "That isn't what happened. The surprise was in the ads: some were cut off, and some had never run. Now that's the screen." },
        { before: "One button made no sense.", after: "It asked, \"Does talking to you help?\" Now every button is a whole question." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "The story, the order it happened in, and what to test. If a person didn't decide it, it isn't decided.",
        inside: "The AI in the app is simulated, and the page says so. Its text and headlines were written in advance. The test with a real AI is on its own page, and shows saved answers.",
      },
      proof: {
        plain: "Every number on the page is worked out from the 14 ads, and you can look through all of them.",
        facts: [
          "This version has its own rules, and has its own tests in a real browser.",
        ],
        gaps: [
          "A real AI read 50 made-up ads without a mistake, so I still don't know where it breaks. It hasn't been tried on real screenshots.",
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "It has three questions to ask. The simulated AI can't answer something new.",
        ],
      },
      next: "Try a real AI on real screenshots, and make the test harder until it fails.",
      owner: "Who would own this at work, and what it would cost to keep going, is an open question, and all I have is a rough estimate: about 1.6 cents for a real AI to read one ad.",
    },
    {
      slug: "capability-atlas",
      title: "Capability Atlas",
      headline: "We had a page of links. People needed a menu.",
      payoff: "People needed a menu.",
      oneLiner: "Show people what a team can do, where it stops and who to ask.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based.",
      company: "None named. It could be any team with a page of links, and the files shown are made up.",
      status: "The live demo is the version on this page.",
      demoLabel: "Open Capability Atlas",
      also: {
        intro: "An earlier version does two things this one doesn't. It uses a different made-up company, a site that reviews mattresses.",
        links: [
          { label: "Ask it your own question", url: "https://jesseliebman.github.io/capability-atlas/second-version/#ask/test" },
          { label: "See a new document fill a gap", url: "https://jesseliebman.github.io/capability-atlas/second-version/#new-document" },
        ],
      },
      short: {
        problem: "People ask what your team does. All you have is a list of links.",
        did: "I built four screens. You hunt for an answer in a pile of files, then sort the pile by what people ask.",
        soWhat: "If people can't see what a team does, they can't use it. Or they use it for the wrong thing.",
      },
      story: [
        "I've seen teams whose work nobody could find in one place. People had questions, and the team had a list of links. So I started with the questions: what can help, how ready it is and what backs the answer.",
        "> Start with what people ask, not with what you have.",
      ],
      tryIt: {
        title: "Did the coupon bring in sales?",
        intro: "A leader wants to know. Which file would you open?",
        choices: [
          { label: "report_FINAL_v2.xlsx", answer: "Not this one.", seen: "Sales by store.", note: "There's nothing about the coupon." },
          { label: "notes from March", answer: "This is the right file.", seen: "It's from a test of the coupon.", note: "Nobody would guess that from the name. On the menu, it's called Coupon test, and the answer is yes." },
          { label: "dashboard link (old?)", answer: "Not this one.", seen: "Sales went up in March.", note: "It doesn't say why." },
        ],
      },
      picture: { file: "capability-atlas.jpg", alt: "Capability Atlas showing the finished menu: six things a team has, under three questions people ask. The coupon test is picked. Before, it took opening three files. Now, it takes one press.", caption: "The same six files, sorted by what people ask. The files are made up." },
      calls: [
        { call: "Start with the question.", why: "People know their question, not your file names.", passed: "A list of our tools", cost: "Some fit two" },
        { call: "Say how ready each thing is.", why: "An idea shouldn't look ready to use.", passed: "Showing only what's done", cost: "It looks less finished" },
        { call: "Say how far to trust it.", why: "A count, a test and a guess aren't the same.", passed: "Letting people assume", cost: "Some look weaker" },
        { call: "Name a job, not a person.", why: "People move on. The page still works.", passed: "A name and an email", cost: "You look up who it is" },
        { call: "Say what's still missing.", why: "That's the next conversation to have.", passed: "A page that looks finished", cost: "It looks unfinished" },
      ],
      learned: [
        { before: "I built the back office first.", after: "Forms, 15 checks, approvals. The person with the question had to get past all of it. Now it starts with a question." },
        { before: "Then I made up a company.", after: "First mattresses, then ferries. You had to learn a business before you got the point. Now it's files any office has." },
        { before: "One press opened a wall of text.", after: "Now each screen gives you one thing to do first, and says less." },
        { before: "Next I built it around one mistake.", after: "That was one step of the work. The point was sorting everything a team knows by what people ask." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "Which story to tell, and what to leave out of it.",
        inside: "There's no AI model inside. What each file says was written ahead of time.",
      },
      proof: {
        plain: "Hunt for the answer yourself. At the end, it tells you how many files you opened.",
        facts: [
          "End-to-end tests go through this version in a real browser, by keyboard too. The count at the end has to match what you pressed.",
          "Every screen has a limit on how many words it can show.",
        ],
        gaps: [
          "It shows how a pile gets sorted. It doesn't show that sorting it saves anybody time at work, because I haven't measured that.",
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "Nobody has seen it for the first time while I watched.",
        ],
      },
      next: "Give each item an owner and a check-by date, so the menu stays current.",
      owner: "Who would own this at work, and what it would cost to keep going, is an open question, and the app says so too: nobody has a plan to keep the menu current.",
    },
  ],
};
