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

export interface Point { name: string; detail: string }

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
  demoLabel: string;
  /** Something more to try in the same app. Shown under the choices. */
  also?: { intro: string; links: { label: string; url: string }[] };
  /** A test of a real AI model, with what it can't tell you. */
  aiTest?: { title: string; measured: string; result: string; mistake: string; limit: string; label: string; url: string };
  short: { problem: string; did: string; soWhat: string };
  story: string[];
  tryIt: { title: string; intro: string; choices: Choice[] };
  /** `words` is what the picture says, a line at a time. */
  picture: { file: string; alt: string; caption: string; words: string[] };
  calls: { call: string; why: string; passed: string; cost: string }[];
  ai: { helped: string; kept: string; inside: string };
  /** The main gap shows without a press. Everything else is a short name to scan and one line about it. */
  proof: { plain: string; gap: string; facts: Point[]; gaps: Point[] };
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
  /** What a visitor should know about every demo. It ends each case study. */
  dataNote: Point[];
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
  dataNote: [
    { name: "Made-up companies and data", detail: "No employer code, data, documents, or branding." },
    { name: "My own demos", detail: "Built from scratch. Not offered or endorsed by my employers." },
  ],
  caseStudies: [
    {
      slug: "queryforge",
      title: "QueryForge",
      headline: "We saw the clicks. We saw the sales. We couldn't connect them.",
      payoff: "We couldn't connect them.",
      oneLiner: "Find out what your data can prove, and what it can't.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based.",
      company: "Moosetail Media, made up. It has a game coming out, and a pilot with a partner.",
      status: "The live demo matches this page.",
      demoLabel: "Open QueryForge",
      also: {
        intro: "Same players, opposite winner. The app also asks which players stay, and the winner changes with what \"stay\" means. You can type your own question there.",
        links: [
          { label: "See which players stay", url: "https://jesseliebman.github.io/queryforge/#step=stay" },
        ],
      },
      short: {
        problem: "People clicked through to a store. Sales came back. Nobody could match the two.",
        did: "I built a way to pull the sources together, check them and report on them. I didn't have to write the SQL.",
        soWhat: "You know what you can trust before it goes in the slide. And the next report doesn't start from zero.",
      },
      story: [
        "I've had to report on numbers from sources that don't share a common ID. You can compare the totals, but you can't match them person by person.",
        "> The sale itself is a black box for any company that sells through somebody else's store.",
        "## What I built",
        "- Sorts: What can be matched, and what can't.",
        "- Hands over: The queries. I paste them in.",
        "- Checks: The download, before it goes in a report.",
        "- Drafts: The report, and help with the email.",
        "I didn't write any of the queries or the scripts.",
        "## Why every query gets checked",
        "My very first SQL query was `SELECT *`. The database admin pinged me in a nanosecond: that could cost $2.5 million to run, you need a `LIMIT`. That was the admin's number, and I can't vouch for it.",
        "I believed it, though. So nothing here gets handed over until it's been checked.",
        "## What the demo does with that",
        "- The launch: It opens on the answer. How the report was made is one press behind that.",
        "- The pilot: Three files land and one is wrong, and you have to catch it.",
        "- The partner: They get a page with the ad spend left out. Yours stays inside.",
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
      picture: { file: "queryforge.jpg", alt: "A QueryForge report: Cometcart gets the most clicks, 52%, and Lanternshop gets the most pre-orders, 49%.", caption: "Press any number to see where it came from. Made-up company, made-up numbers.",
        words: [
          "Two stores, two winners.",
          "Cometcart gets the most clicks. Lanternshop gets the most pre-orders. Don't move money on this alone.",
          "Share of store clicks: Cometcart 52%, Lanternshop 30%, Burrowbuy 18%.",
          "Share of pre-orders: Lanternshop 49%, Cometcart 34%, Burrowbuy 17%.",
          "A rule did the math. Press any number.",
          "What this report can't tell you: which ad or email led to a pre-order, who went straight to a store, or if a store counted wrong.",
        ] },
      calls: [
        { call: "Say what can't be matched.", why: "Pre-orders come with no click attached. The report says so.", passed: "Guessing which ad sold them", cost: "A less exciting answer" },
        { call: "Let a person run the queries.", why: "It works without a login to the database.", passed: "Plugging it straight in", cost: "One paste, one download" },
        { call: "Stop when a check fails.", why: "Old file? Missing day? Then there's no report.", passed: "A report with a warning on it", cost: "Sometimes a second run" },
        { call: "Mark what stays inside.", why: "Every number made from it is kept off the partner's copy, and the email is checked too.", passed: "Trusting memory", cost: "Two versions to look at" },
      ],
      ai: {
        helped: "It drafted the code, the queries, the tests and the write-ups. Nothing stayed until it had been run and checked.",
        kept: "What a number means, what the report leads with, and who gets it.",
        inside: "There's no AI model inside the demo. The queries and the emails were prepared ahead. In the real one, AI writes the queries and I run them.",
      },
      proof: {
        plain: "If the file is old, cut short or a day behind, you don't get a report. Try to break it and see.",
        gap: "I'm the only one who runs the real one so far. I built it so others could run it, but nobody has tried yet. A colleague would need access before they could.",
        facts: [
          { name: "A real phone", detail: "I've used it on mine." },
          { name: "The rules", detail: "Written down, numbered and testable." },
          { name: "The numbers", detail: "Tested against a second count that doesn't use the queries." },
          { name: "Every step", detail: "Copy, run, download and hand the file back, in a real browser and on a narrow screen." },
          { name: "Both launches", detail: "They don't share a table or a query. The same checks catch the bad files in both." },
          { name: "The database and the PDF", detail: "Both are real, and both are read in your browser." },
        ],
        gaps: [
          { name: "Safari itself", detail: "Not tried yet. Chrome, Firefox and Safari's engine are tested." },
          { name: "Screen readers", detail: "Nobody has gone through it with a real one yet." },
          { name: "The downloads folder", detail: "The real one watches it. A web page can't, so in the demo you hand it the file." },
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
      status: "The live demo matches this page.",
      demoLabel: "Open ProductFoundry",
      aiTest: {
        title: "Can a real AI read the ads?",
        measured: "Did it copy 50 made-up ads exactly, make anything up, and know what kind of ad each one was? The pass mark was written down first.",
        result: "50 of 50 right on every count. A second run gave the same answers.",
        mistake: "The AI made none. The app's own rules missed some: 8 ads had words cut off, and the rules flagged 4.",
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
        "At a global enterprise company, we had a list of every ad. How each ad did was in a dashboard. What it said was a screenshot.",
        "> The one thing we needed to change was stuck in an image.",
        "## The first pass",
        "I built an agent that turned the images into text. Then I ran every ad through our standards.",
        "Many had problems that got them cut off, or kept them from showing. Some weren't running at all, and we never knew.",
        "## Then I could ask",
        "I gave the agent how each ad was doing and asked it about trends. The report became a proposal: rewrite the words, test them, and have the numbers behind every change.",
        "## What came before it",
        "This app first asked why people quit setup. I once built one, and it was a labyrinth. But of the folks who finished the free trial and the setup, more than nine in ten became customers.",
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
      picture: { file: "productfoundry-ai.jpg", alt: "ProductFoundry after the first pass: the sheet said all 14 ads were live, but three are cut off, one isn't showing and one never ran.", caption: "5 had a problem, and nobody knew. Made-up company, made-up numbers.",
        words: [
          "The sheet said all 14 were live.",
          "5 had a problem, and nobody knew.",
          "Cut off: Knife set, Spice box and Kids' cooking. The text is too long for its spot.",
          "Not showing: Cake tins. The button is too long, so the app skips the ad.",
          "Never ran: Tea class. Nothing is wrong with it. Nobody turned it on.",
        ] },
      calls: [
        { call: "Text first, questions second.", why: "Nothing can compare words that are stuck in an image.", passed: "Asking AI to pick", cost: "A step before the fun part" },
        { call: "Same rules for every ad.", why: "A rule counts the letters. It doesn't get tired by the last ad.", passed: "Checking by eye", cost: "Rules to write first" },
        { call: "Take out the biggest one.", why: "One great week can make a bad idea look good. The AI falls for it on purpose. Then the app asks why that ad worked.", passed: "Trusting the average", cost: "A less exciting chart" },
        { call: "Change one thing in the test.", why: "If the headline and the text both change, you can't say which one worked. In the app, \"Save 20% on a knife set\" becomes \"You save 20% on a knife set\".", passed: "Rewriting it all at once", cost: "It's slower" },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups. Nothing stayed until it had been run and checked.",
        kept: "The story, the order it happened in, and what to test. If a person didn't decide it, it isn't decided.",
        inside: "The AI in the app is simulated: its answers were written in advance. The test with a real AI is on its own page.",
      },
      proof: {
        plain: "Every number on the page is worked out from the 14 ads, and you can look through all of them.",
        gap: "A real AI read 50 made-up ads without a mistake, so I still don't know where it breaks. It hasn't been tried on real screenshots.",
        facts: [
          { name: "A real phone", detail: "I've used it on mine." },
          { name: "The rules", detail: "It has its own, with its own tests in a real browser." },
        ],
        gaps: [
          { name: "Safari itself", detail: "Not tried yet. Chrome, Firefox and Safari's engine are tested." },
          { name: "Screen readers", detail: "Nobody has gone through it with a real one yet." },
          { name: "New questions", detail: "It has three to ask. The simulated AI can't answer something new." },
        ],
      },
      next: "Try a real AI on real screenshots, and make the test harder until it fails.",
      owner: "Who would own this at work, and what it would cost to keep going, is an open question, and a real AI would cost about 1.6 cents to read one ad.",
    },
    {
      slug: "capability-atlas",
      title: "Capability Atlas",
      headline: "We had a page of links. People needed a menu.",
      payoff: "People needed a menu.",
      oneLiner: "Show people what a team can do, where it stops and who to ask.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based.",
      company: "None named. It could be any team with a page of links, and the files shown are made up.",
      status: "The live demo matches this page.",
      demoLabel: "Open Capability Atlas",
      also: {
        intro: "There's more to do with the menu. Ask it something, and it says so when it can't help. A new file fills a gap, and you decide what to believe. You can also see what an AI would read.",
        links: [
          { label: "Ask it your own question", url: "https://jesseliebman.github.io/capability-atlas/#ask" },
          { label: "See a new file fill a gap", url: "https://jesseliebman.github.io/capability-atlas/#new-file" },
        ],
      },
      short: {
        problem: "People ask what your team does. All you have is a list of links.",
        did: "I built four screens. You hunt for an answer in a pile of files, then sort the pile by what people ask.",
        soWhat: "If people can't see what a team does, they can't use it. Or they use it for the wrong thing.",
      },
      story: [
        "I've seen teams whose work nobody could find in one place. People had questions, and the team had a list of links.",
        "> Start with what people ask, not with what you have.",
        "So the menu says what can help, how ready it is and what backs the answer.",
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
      picture: { file: "capability-atlas.jpg", alt: "Capability Atlas showing the finished menu: six things a team has, under three questions people ask. The coupon test is picked. Before, it took opening three files. Now, it takes one press.", caption: "The same six files, sorted by what people ask. The files are made up.",
        words: [
          "Now anyone can find it.",
          "Same leader: “Did the coupon bring in sales?”",
          "What's working? Weekly sales report and Sales dashboard.",
          "Did it make a difference? Customer survey and Coupon test. Coupon test is picked.",
          "What should we do next? Sales forecast (on trial) and Budget planner (just an idea).",
          "Yes. Randomly picked stores sold more with it. “We picked stores at random. The ones with the coupon outsold the rest.” The testing lead, March 27, 2026. Made up for this demo.",
          "Can I trust it? High. Stores were picked at random, and the gap was bigger than luck usually makes.",
          "Where does it stop? It only covers that one coupon.",
          "Who do I ask? The testing lead.",
          "Before: notes from March, 3 files opened. Now: Coupon test, under its question, 1 press.",
        ] },
      calls: [
        { call: "Start with the question.", why: "People know their question, not your file names.", passed: "A list of our tools", cost: "Some fit two" },
        { call: "Say how ready each thing is.", why: "An idea shouldn't look ready to use.", passed: "Showing only what's done", cost: "It looks less finished" },
        { call: "Say how far to trust it.", why: "A count, a test and a guess aren't the same.", passed: "Letting people assume", cost: "Some look weaker" },
        { call: "Name a job, not a person.", why: "People move on. The page still works.", passed: "A name and an email", cost: "You look up who it is" },
        { call: "Say what's still missing.", why: "That's the next conversation to have.", passed: "A page that looks finished", cost: "It looks unfinished" },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups. Nothing stayed until it had been run and checked.",
        kept: "Which story to tell, and what to leave out of it.",
        inside: "There's no AI model inside. What each file says was written ahead of time.",
      },
      proof: {
        plain: "Hunt for the answer yourself. At the end, it tells you how many files you opened.",
        gap: "It shows how a pile gets sorted. It doesn't show that sorting it saves anybody time at work, because I haven't measured that.",
        facts: [
          { name: "A real phone", detail: "I've used it on mine." },
          { name: "Every step", detail: "Tested in a real browser, by keyboard too." },
          { name: "The count at the end", detail: "It has to match what you pressed." },
          { name: "The words", detail: "Every screen has a limit on how many it can show." },
        ],
        gaps: [
          { name: "Safari itself", detail: "Not tried yet. Chrome, Firefox and Safari's engine are tested." },
          { name: "Screen readers", detail: "Nobody has gone through it with a real one yet." },
          { name: "First-time visitors", detail: "Nobody has seen it for the first time while I watched." },
        ],
      },
      next: "Give each item an owner and a check-by date, so the menu stays current.",
      owner: "Who would own this at work, and what it would cost to keep going, is an open question, and the app says so too: nobody has a plan to keep the menu current.",
    },
  ],
};
