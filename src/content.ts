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
  short: { problem: string; did: string; soWhat: string };
  story: string[];
  tryIt: { title: string; intro: string; choices: Choice[] };
  picture: { file: string; alt: string; caption: string };
  calls: { call: string; why: string; passed: string; cost: string }[];
  learned: { before: string; after: string }[];
  ai: { helped: string; kept: string; inside: string };
  proof: { plain: string; facts: string[]; gaps: string[] };
  next: string;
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
      proves: "Turning sources that were never meant to fit into one report people can trust, and doing it again for the next launch.",
    },
    {
      slug: "productfoundry-ai",
      name: "ProductFoundry",
      tagline: "Find the real problem before you pay to fix the wrong one.",
      summary:
        "Leadership hands you one vague sentence. Sort what people saw from what people say, pick the problem, pick the fix, and write down why. A simulated AI drafts along the way. You decide.",
      status: "mvp-built",
      accent: "#12382b",
      demoUrl: "https://jesseliebman.github.io/productfoundry-ai/",
      repoUrl: "https://github.com/jesseliebman/productfoundry-ai",
      caseStudy: true,
      proves: "Making a call when nobody has the full picture, and leaving a trail anybody can follow.",
    },
    {
      slug: "capability-atlas",
      name: "Capability Atlas",
      tagline: "Take what a team knows and turn it into one page people can use.",
      summary:
        "Find out what another team can do for you, try it, and see when not to call. New pages have to pass checks and a review before anybody sees them.",
      status: "mvp-built",
      accent: "#a82e18",
      demoUrl: "https://jesseliebman.github.io/capability-atlas/",
      repoUrl: "https://github.com/jesseliebman/capability-atlas",
      caseStudy: true,
      proves: "Getting what people know out of their heads and into something the rest of the company can use.",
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
      short: {
        problem: "People clicked through to a store. Sales came back. Nobody could match the two.",
        did: "I built a way to pull the sources together, check them and report on them. I didn't have to write the SQL.",
        soWhat: "You know what you can trust before it goes in the slide. And the next launch doesn't start from zero.",
      },
      story: [
        "At work, we added tracking to a launch website so we could see the button clicks. We wanted to know which stores people were heading to. But the stores did the selling, not us. We could see somebody leave for a store, and we could see the pre-orders come back. We couldn't connect them one to one.",
        "> That piece is a black box for any company that sells through somebody else's store.",
        "## What I built",
        "A way to work with what we did have. It works out what can be matched and what can't. It gives me the queries, and I paste them in. It watches for the download, checks it, and puts the report together. It even helps me draft the email. I didn't write any of the queries or the scripts.",
        "## Why every query gets checked",
        "The first time I had SQL credentials, my very first query was `SELECT *`. The database admin pinged me in a nanosecond: that could cost $2.5 million to run, you need a `LIMIT`. So nothing here gets handed over until it's been checked.",
        "## Then I did it again",
        "A second launch. This time some of the numbers came in a PDF and some in a CSV, and the rest came from our database. Different sources, different report. Same process.",
        "Then people see a report and want more. One team has an export to add. Another wants its own version. It's a one-off, so it can't wait for somebody to build a dashboard.",
        "## What the demo does with that",
        "It has both launches. In the second, Moosetail's partner sends a PDF. You get two versions of the same numbers: one to send the partner, with the ad spend left out, and one to dig through that stays inside. When a report is worth keeping, it writes the brief for the team who would build it properly.",
      ],
      tryIt: {
        title: "Somebody clicks through to a store. What can you know?",
        intro: "Pick the first one, then the last.",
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
        { before: "I showed one small piece.", after: "The first demo was all about what \"stick around\" means. That's one check inside the real job. So I rebuilt it to show the whole job." },
        { before: "I ran the same launch twice.", after: "I'd swapped the game for a movie and kept the same kind of report. What really changes is where the data comes from and who reads it. So now it's a pilot with a partner." },
        { before: "I made it about an online store.", after: "The question has to be one somebody would lose sleep over. So the company changed." },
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
          "The game and the pilot run through the same six steps. They don't share a single table or query.",
          "The database is a real one, and it runs in your browser. The partner's PDF is a real PDF, and it gets read there too.",
        ],
        gaps: [
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "The one I use at work watches my downloads folder. A web page can't do that, so in the demo you hand it the file.",
          "I'm the only one who runs the real one so far. It's built so anybody could.",
        ],
      },
      next: "Have somebody else run it, start to finish, without me.",
    },
    {
      slug: "productfoundry-ai",
      title: "ProductFoundry",
      headline: "Everybody knew why people quit. Nobody had checked.",
      payoff: "Nobody had checked.",
      oneLiner: "Find the real problem before you pay to fix the wrong one.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based, and the AI in it is simulated.",
      company: "Shelfmate, made up. A tool that helps small shops sell online.",
      status: "The live demo is the version on this page.",
      earlier: { text: "The first version is still there too.", url: "https://jesseliebman.github.io/productfoundry-ai/first-version/" },
      demoLabel: "Open ProductFoundry",
      short: {
        problem: "\"Too many people quit setup. Fix it.\" Everybody in the meeting already knows why.",
        did: "I built a path from that sentence to a plan. You check the reason before you pick a fix.",
        soWhat: "AI will write you a beautiful plan for the wrong problem. Then somebody has to pay to build it.",
      },
      story: [
        "I once worked on software for people who sell online. Setup was a labyrinth. But of the folks who finished the free trial and the setup, more than nine in ten became customers.",
        "So it's a fair question: when somebody quits, is it the product or the maze in front of it?",
        "> You can't answer that from a conference room. You have to go look.",
      ],
      tryIt: {
        title: "Why do people quit setup?",
        intro: "Pick the reason. Watch what you'd build change.",
        choices: [
          { label: "They can't see how much is left", answer: "Build a map of the steps.", seen: "8 of the 12 sellers we watched needed three or more other websites open to finish.", note: "Every step, how long it takes, and who does it." },
          { label: "Their product list won't load", answer: "Build a list fixer.", seen: "41 people wrote to support about it last quarter.", note: "Load a messy spreadsheet. Get back the rows to fix." },
          { label: "They never see it work", answer: "Put one product up for sale on day one.", seen: "22% of trials end before a single product is up for sale.", note: "Three reasons, three different things to build. Pick the wrong reason and you build the wrong thing really well." },
        ],
      },
      picture: { file: "productfoundry-ai.jpg", alt: "ProductFoundry showing three possible problems side by side, each with one thing somebody counted, and one chosen.", caption: "Three problems, and something somebody really counted for each. Made-up company, made-up numbers." },
      calls: [
        { call: "Hearing it a lot isn't proof.", why: "The AI calls it a fact because three meetings said it. It's wrong on purpose.", passed: "Trusting the AI's label", cost: "You have to stop and think" },
        { call: "No plan until there's a problem.", why: "Say what's wrong before you say what to build.", passed: "One button that writes it all", cost: "It's slower than a prompt" },
        { call: "Go against the AI, but say why.", why: "Everything waits for your reason. It stays with the plan.", passed: "A quiet override", cost: "You can't wave it through" },
        { call: "Cut it, and it's gone from the demo.", why: "The phone on the page only does what you kept.", passed: "A picture that never changes", cost: "It only knows four fixes" },
      ],
      learned: [
        { before: "Every answer got a pat on the back.", after: "Somebody tried it and couldn't tell a good choice from a bad one. Now a weak choice looks weak, all the way to the end." },
        { before: "I made you do all the work first.", after: "Six steps before there was anything to see. Now you make one choice on the first screen." },
        { before: "I made it about planning hikes.", after: "I've never worked in hiking. I have worked in the setup labyrinth." },
        { before: "Steps said done too soon.", after: "The tests didn't notice. Going through it by hand did. Now there's a test." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "The problem, the choice and the reason. If a person didn't decide it, it isn't decided.",
        inside: "The AI in the app is simulated, and the page says so. Its drafts were written in advance.",
      },
      proof: {
        plain: "Follow a requirement back to the problem, evidence, and decision behind it.",
        facts: [
          "35 acceptance criteria were written before the first version was built.",
          "68 automated tests cover the first version, including all nine ways a problem and a solution can be paired.",
          "9 end-to-end tests go through the first version in a real browser, including the whole trip by keyboard.",
          "The new design runs on the same rules, and has its own tests in a real browser.",
        ],
        gaps: [
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. The first version is tested in Chrome only. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "One example company. The simulated AI can't answer something new.",
        ],
      },
      next: "Put a real AI model behind the drafts and keep every check exactly where it is.",
    },
    {
      slug: "capability-atlas",
      title: "Capability Atlas",
      headline: "The answer was in somebody's goodbye interview.",
      payoff: "goodbye interview.",
      oneLiner: "Turn what a team knows into one page people can use.",
      role: "I chose the problem, the rules and the tests. AI drafted the code. This app is rule-based.",
      company: "Pillow Fort, made up. A site that reviews mattresses.",
      status: "The live demo is the version on this page.",
      earlier: { text: "The first version is still there too.", url: "https://jesseliebman.github.io/capability-atlas/first-version/" },
      demoLabel: "Open Capability Atlas",
      short: {
        problem: "The team that knows the answer never wrote it down in one place.",
        did: "I built one page out of seven scraps. Every sentence shows where it came from.",
        soWhat: "When folks can't find the answer, they start guessing.",
      },
      story: [
        "I ran the numbers for a group of mattress review sites. Writers, designers, search folks and the stores that paid us all had a piece of the same page. Each of them knew something the others needed.",
        "That's most companies. What people know is there. It's in a chat thread, a ticket, and the head of somebody whose last day was Friday.",
        "> Document first, gain the knowledge, then accelerate.",
      ],
      tryIt: {
        title: "How many clicks does a fair test need?",
        intro: "Two people wrote down two different numbers. Who do you believe?",
        choices: [
          { label: "The slide: 200", answer: "It's older, and it doesn't say why.", seen: "Slide deck, 2024.", note: "It looks official, because slides always do." },
          { label: "The goodbye interview: 500", answer: "This one wins.", seen: "Interview with the head of page testing, 2026. \"Under 500 clicks I would not run it. You only catch the huge effects, and huge effects are rare.\"", note: "It's newer, it's from the person who did the work, and it gives a reason. The page still shows the 200 it replaced." },
          { label: "Split the difference: 350", answer: "Now you have a number nobody believes.", seen: "Nobody. That's the problem.", note: "That's what a smooth summary does. It hides the argument." },
        ],
      },
      picture: { file: "capability-atlas.jpg", alt: "Capability Atlas showing one answer opened up to the two quotes behind it and the documents they came from.", caption: "Press a sentence and see who said it. Made-up team, made-up documents." },
      calls: [
        { call: "Every sentence keeps its source.", why: "A page with no sources is a rumor in a good font.", passed: "A clean summary", cost: "Somebody has to read" },
        { call: "Write it down once.", why: "People and AI get the same facts. Fix one and it's fixed everywhere.", passed: "A second copy for software", cost: "Every fact needs a source" },
        { call: "Say what's missing.", why: "That's the next conversation to have.", passed: "A guess that sounds right", cost: "It looks unfinished" },
        { call: "Tell people when not to call.", why: "Nobody has to book a meeting to hear no.", passed: "A list of services", cost: "Fewer requests" },
        { call: "Quote it, don't make it up.", why: "If nobody wrote it down, it tells you that.", passed: "A chatbot that never says no", cost: "Odd wording can miss" },
      ],
      learned: [
        { before: "I built the back office first.", after: "Forms, 15 checks, approvals. The person with the question had to get past all of it. Now it starts with their question." },
        { before: "My pages looked finished.", after: "You couldn't tell what we knew from what we hoped. Now you can see who said it and what's missing." },
        { before: "Nothing new could get in.", after: "Now a new document waits for a person. You approve each fact, change it or turn it down, and the answer changes with you." },
        { before: "I hid what the buttons changed.", after: "I tested it myself and thought they were broken. Now whatever you press changes right where you pressed it." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "Which source wins, and what to call missing.",
        inside: "There's no AI model inside. The question box matches words and quotes sentences.",
      },
      proof: {
        plain: "Pick any sentence and you can see the document it came from.",
        facts: [
          "32 acceptance criteria were written before the first version was built.",
          "94 automated tests cover the first version: its checks, its approvals and its search.",
          "23 end-to-end tests go through the first version in a real browser, including writing, rejecting, fixing and publishing a page by keyboard.",
          "The new design has its own tests too, including a new document going from unread to part of the answer.",
        ],
        gaps: [
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. The first version is tested in Chrome only. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "The slider shows how sturdy a finding is if the two groups of readers weren't alike. It can't tell you what the new page caused.",
          "The checks can tell you a page is complete. They can't tell you it's any good.",
        ],
      },
      next: "Let the person who knows the answer fix the page.",
    },
  ],
};
