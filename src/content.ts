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
  /** Shown as dots out of ten. */
  tens?: { label: string; n: number }[];
}

/** One shape for every case study: the short version first, something to press, then the detail for whoever wants it. */
export interface CaseStudy {
  slug: string;
  title: string;
  headline: string;
  oneLiner: string;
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
    "Portfolio of Jesse Liebman, Senior Technical Product Manager and AI Product Manager. Three independent demo apps built with synthetic data, plus case studies.",
  thesis:
    "Strong product judgment plus AI-assisted technical execution produces software that is reliable, usable, and honest about its limits.",
  intro: [
    "I build products that turn complex problems into clear decisions and practical solutions. My work combines product strategy, technical execution, and AI-assisted development to move ideas from discovery through working software.",
    "I'm a Senior Technical Product Manager and AI Product Manager. This portfolio is three small applications that I specified, built with AI assistance, tested, and documented. Each one is a working demo, not a mockup, and each is built so you can inspect how it was decided as well as how it looks.",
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
      tagline: "Ask a business question. Get an answer you can trust.",
      summary:
        "A made-up media company has a cartoon, a movie and a game. Which ones send players who stay? Ask in plain words. It checks what you meant, answers in one sentence, and says no when the data can't tell you.",
      status: "mvp-built",
      accent: "#0a47ad",
      demoUrl: "https://jesseliebman.github.io/queryforge/",
      repoUrl: "https://github.com/jesseliebman/queryforge",
      caseStudy: true,
      proves: "Deciding what a number means before anybody acts on it, and building the checks that hold it there.",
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
      headline: "Same question. Three answers. Nobody told you.",
      oneLiner: "Ask a question about your business in plain words. Get an answer you can trust, or a straight no.",
      role: "I picked the problem, made the product calls and set the tests. AI drafted the code.",
      company: "Moosetail Media, made up. A cartoon, a movie and a game about a space dog.",
      status: "The live demo is the version on this page.",
      demoLabel: "Open QueryForge",
      short: {
        problem: "Somebody asks which ads and shows bring in players who stick around. It sounds like one question. It's three.",
        did: "I built a tool that asks what you meant before it answers, then answers in one sentence.",
        soWhat: "Pay to bring in the wrong players and they're gone by Friday. So is the budget.",
      },
      story: [
        "The first time I had SQL credentials, my very first query was SELECT *. The database admin pinged me in a nanosecond: that could cost $2.5 million to run, you need a LIMIT. The computer was going to do exactly what I asked. It had no idea I was asking for the wrong thing.",
        "AI gives that same button to everybody in the company. Type a question, get a confident number, put it in the slide. QueryForge is my answer to what should happen between the question and the slide.",
      ],
      tryIt: {
        title: "Which one sends players who stick around?",
        intro: "The TV show or the ads? Depends what you mean. Pick one, then pick the last one.",
        choices: [
          { label: "Still playing after 30 days", answer: "The TV show wins.", tens: [{ label: "From the TV show", n: 8 }, { label: "From ads", n: 5 }], note: "Easy. Buy more TV show." },
          { label: "Still playing after 90 days", answer: "The TV show wins again.", tens: [{ label: "From the TV show", n: 6 }, { label: "From ads", n: 3 }], note: "Still easy. Nobody has asked about money yet." },
          { label: "Still paying after 90 days", answer: "Now the ads win.", tens: [{ label: "From the TV show", n: 3 }, { label: "From ads", n: 5 }], note: "Same players, same data, opposite answer. Whoever picks the meaning has picked the winner. That should be a person, and it should be written down." },
        ],
      },
      picture: { file: "queryforge.jpg", alt: "QueryForge answering a question: TV Show players are far more likely to stick around than Social Ads players, shown as 6 of 10 against 3 of 10.", caption: "The answer comes first, in a sentence. Made-up company, made-up numbers." },
      calls: [
        { call: "Ask, don't guess.", why: "If a word has three meanings, the page stops and offers all three with nothing picked for you.", passed: "Picking the likely one", cost: "One more click before you see anything" },
        { call: "Say no, and say why.", why: "There's no country in this data. Ask about country and it tells you that, by name.", passed: "Skipping the word and answering anyway", cost: "It turns down some perfectly fair questions" },
        { call: "Never say \"because\" without proof.", why: "Sign-ups jumped the same month as a promotion. It tells you what we know, what we don't, and what would settle it.", passed: "A yes that sounds smart", cost: "A longer answer than people want" },
        { call: "Leave out players who just got here.", why: "You can't fail a 90-day test in seven days. They're counted, and set aside.", passed: "Counting them as gone", cost: "The newest months stay blank" },
      ],
      learned: [
        { before: "I led with a table and a list of checks.", after: "Every number on it was right, and you still had to work to find the answer. Now the answer is a sentence, and the table is there if you want it." },
        { before: "I thought passing the tests meant it worked.", after: "Then it got about 80 questions the tests had never seen. Ask for the lowest and it proudly led with the highest. All of those are fixed, and each has a test now." },
        { before: "I made it about an online store.", after: "Nobody asks a store which cartoon sends the best players. The question has to be one somebody would lose sleep over, so the company changed." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups. It let me try an idea before I committed to it, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "What a number means. That belongs to a person with their name on it.",
        inside: "There's no AI model inside. The part that reads your question is a set of written rules, and the page says so. The point is the checks: they'd be the same ones I'd put in front of a real model.",
      },
      proof: {
        plain: "Every answer has to add up to the total, come from enough players, and come from players old enough to count. If it doesn't, the page says so.",
        facts: [
          "92 acceptance criteria say what it has to do. Each one is numbered and testable.",
          "113 automated tests check the numbers, the refusals and accessibility.",
          "55 end-to-end tests use it the way a person would, in a real browser: typing, choosing, using only the keyboard, on a narrow screen.",
          "Eleven numbers are defined once each, with an owner. Two are drafts, and those are blocked unless you choose to use them.",
          "Every result can be downloaded as a record and run again to get the same numbers.",
        ],
        gaps: [
          "Tested in Chrome, in Firefox, and in the engine Safari is built on. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "It can't leave a group out, name a top three, or work out an average. It says so instead of trying.",
        ],
      },
      next: "Add what each player cost. Until then nobody can say whether the show is really the better buy, and the page tells you that too.",
    },
    {
      slug: "productfoundry-ai",
      title: "ProductFoundry",
      headline: "Everybody knew why people quit. Nobody had checked.",
      oneLiner: "Find the real problem before you pay to fix the wrong one.",
      role: "I picked the problem, made the product calls and set the tests. AI drafted the code.",
      company: "Shelfmate, made up. A tool that helps small shops sell online.",
      status: "The live demo is the version on this page.",
      earlier: { text: "The first version is still there too.", url: "https://jesseliebman.github.io/productfoundry-ai/first-version/" },
      demoLabel: "Open ProductFoundry",
      short: {
        problem: "Leadership says: too many people quit before they finish setup, fix it. Everybody in the meeting already knows why.",
        did: "I built a path from that one sentence to a plan. It makes you check the reason before you pick a fix.",
        soWhat: "AI will write you a beautiful plan for the wrong problem. Then somebody has to pay to build it.",
      },
      story: [
        "I once worked on software for people who sell online. Setup was a labyrinth. But of the folks who finished the free trial and the setup, more than nine in ten became customers.",
        "So it's a fair question: when somebody quits, is it the product or the maze in front of it? You can't answer that from a conference room. You have to go look.",
      ],
      tryIt: {
        title: "Why do people quit setup?",
        intro: "Pick the reason. Watch what you'd build change.",
        choices: [
          { label: "They can't see how much is left", answer: "Build a map of the steps.", seen: "8 of the 12 sellers we watched needed three or more other websites open to finish.", note: "One page: every step, how long it takes, and who has to do it." },
          { label: "Their product list won't load", answer: "Build a list fixer.", seen: "41 people wrote to support about it last quarter.", note: "Load the messy spreadsheet, get back the three rows to fix." },
          { label: "They never see it work", answer: "Put one product up for sale on day one.", seen: "22% of trials end before a single product is up for sale.", note: "One sale first. The rest of setup after that. Three reasons, three different things to build: pick the wrong reason and you build the wrong thing really well." },
        ],
      },
      picture: { file: "productfoundry-ai.jpg", alt: "ProductFoundry showing three possible problems side by side, each with one thing somebody counted, and one chosen.", caption: "Three problems, and something somebody really counted for each. Made-up company, made-up numbers." },
      calls: [
        { call: "Hearing it a lot isn't proof.", why: "\"Setup takes too long\" came up in three leadership meetings. Nobody had measured it. The AI calls it evidence, and it's wrong on purpose.", passed: "Trusting the AI's label", cost: "You have to stop and think about it" },
        { call: "No plan until there's a problem.", why: "You can't write what to build until you've said what's wrong and picked a way to fix it.", passed: "One button that writes the whole document", cost: "It's slower than typing a prompt" },
        { call: "Go against the AI, but say why.", why: "Turn down its pick and everything waits until you give a reason. The reason stays with the plan.", passed: "A quiet override nobody finds out about", cost: "You can't wave it through" },
        { call: "Drop it from the plan, lose it from the demo.", why: "The phone on the page only does what you kept. Take a requirement away and that part is gone.", passed: "A pretty picture that never changes", cost: "It only knows four solutions" },
      ],
      learned: [
        { before: "I made you do all the work first.", after: "Six steps before there was anything to see, about three minutes. Nobody has three minutes. Now you make one choice on the first screen, and on the last one you can change your mind and watch the plan change." },
        { before: "I made it about planning hikes.", after: "I've never worked in hiking. I have worked in the setup labyrinth, so that's the story now." },
        { before: "Later steps said done before anybody did them.", after: "The tests didn't notice. Going through it by hand did. It's fixed, and there's a test for it." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups. It let me try an idea before I committed to it, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "The problem, the choice and the reason. If a person didn't decide it, it isn't decided.",
        inside: "The AI in the app is simulated, and the page says so. Its drafts were written in advance.",
      },
      proof: {
        plain: "Point at anything the plan has to do and you can follow it back: what we decided, what the problem was, and who really saw it.",
        facts: [
          "35 acceptance criteria were written before the first version was built.",
          "68 automated tests cover the first version, including all nine ways a problem and a solution can be paired.",
          "9 end-to-end tests go through the first version in a real browser, including the whole trip by keyboard.",
          "The new design runs on the same rules, with 60 automated and 46 end-to-end tests of its own.",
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
      headline: "The answer was in an old slide, a chat and somebody's goodbye interview.",
      oneLiner: "Take what a team knows, scattered all over the place, and turn it into one page people can use.",
      role: "I picked the problem, made the product calls and set the tests. AI drafted the code.",
      company: "Pillow Fort, made up. A site that reviews mattresses.",
      status: "The live demo is the version on this page.",
      earlier: { text: "The first version is still there too.", url: "https://jesseliebman.github.io/capability-atlas/first-version/" },
      demoLabel: "Open Capability Atlas",
      short: {
        problem: "Somebody wants to rebuild a page. The team that could tell them if it'll help has never written down what it knows in one place.",
        did: "I built one page out of seven scraps. Every sentence remembers where it came from.",
        soWhat: "When folks can't find the answer they stop asking. Then they start guessing.",
      },
      story: [
        "I ran the numbers for a group of mattress review sites. Writers, designers, search folks and the stores that paid us all had a piece of the same page. Each of them knew something the others needed.",
        "That's most companies. What people know is there. It's in a chat thread, a ticket, and the head of somebody whose last day was Friday. Document first, gain the knowledge, then accelerate.",
      ],
      tryIt: {
        title: "How many clicks does a fair test need?",
        intro: "Two people on the same team wrote down two different numbers. Who do you believe?",
        choices: [
          { label: "The slide: 200", answer: "It's older, and it doesn't say why.", seen: "Slide deck, 2024.", note: "It looks official, because slides always do." },
          { label: "The goodbye interview: 500", answer: "This one wins.", seen: "Interview with the head of page testing, 2026. \"Under 500 clicks I would not run it. You only catch the huge effects, and huge effects are rare.\"", note: "It's newer, it's from the person who did the work, and it gives a reason. The page says 500, and it still shows you the 200 it replaced." },
          { label: "Split the difference: 350", answer: "Now you have a number nobody believes.", seen: "Nobody. That's the problem.", note: "This is what a smooth summary does when two sources disagree. It hides the argument. The page has it out in the open." },
        ],
      },
      picture: { file: "capability-atlas.jpg", alt: "Capability Atlas showing one sentence opened up to the quote behind it, who said it, and a note that an older slide disagreed.", caption: "Press a sentence and see who said it. Made-up team, made-up documents." },
      calls: [
        { call: "Every sentence keeps its source.", why: "A nice page with no sources is a rumor in a good font.", passed: "A clean summary", cost: "Somebody has to do the reading" },
        { call: "Write it down once.", why: "The page, the question box and the file an AI gets all read the same facts. That file has the quotes, what the words mean, what's missing, and what the slider shows, in words. Fix a fact and it's fixed everywhere.", passed: "A nice page for people and a second copy for software", cost: "Every fact has to be pulled apart and sourced before anybody sees it" },
        { call: "Say what's missing.", why: "Each topic lists one thing nobody has written down. That's the next conversation to have.", passed: "Filling the hole with something that sounds right", cost: "The page admits it isn't finished" },
        { call: "Tell people when not to call.", why: "If a page gets too few clicks to test, it says so. Nobody has to book a meeting to hear no.", passed: "A list of services", cost: "Fewer requests" },
        { call: "Quote it, don't make it up.", why: "Ask a question and you get a sentence somebody stands behind. If nobody wrote it down, you get told that.", passed: "A chatbot that always has something to say", cost: "Unusual wording can miss an answer that's there" },
      ],
      learned: [
        { before: "I built the back office first.", after: "Forms, 15 checks, approvals, three different roles. All of it worked. The person with the question had to get past all of it to find an answer, so the new design starts with their question." },
        { before: "My pages looked finished.", after: "You couldn't tell what we knew from what we hoped. Now you can see who said it, who disagreed, and what's still missing." },
        { before: "I put the buttons at the top and what they changed further down.", after: "When I tested it myself I thought the buttons were broken. They worked, but you couldn't see it. Now it goes one screen at a time, and whatever you press changes right where you pressed it." },
      ],
      ai: {
        helped: "It drafted the code, the tests and the write-ups. It let me try an idea before I committed to it, and it went looking for what was wrong. Nothing stayed until it had been run and checked.",
        kept: "Which source wins, and what to call missing.",
        inside: "There's no AI model inside. The question box matches words and quotes sentences. The reading and sorting were done ahead of time, not by the app.",
      },
      proof: {
        plain: "Pick any sentence on the page and you can see the document it came from. If two of them argued, you can see that too.",
        facts: [
          "32 acceptance criteria were written before the first version was built.",
          "94 automated tests cover the first version: its checks, its approvals and its search.",
          "23 end-to-end tests go through the first version in a real browser, including writing, rejecting, fixing and publishing a page by keyboard.",
          "The new design has 164 automated and 38 end-to-end tests of its own.",
        ],
        gaps: [
          "This version is tested in Chrome, in Firefox, and in the engine Safari is built on. The first version is tested in Chrome only. Not in Safari itself, and not on a real phone.",
          "Nobody has gone through it with a real screen reader yet.",
          "The slider shows how sturdy a finding is if the two groups of readers weren't alike. It can't tell you what the new page caused.",
          "The checks can tell you a page is complete. They can't tell you it's any good.",
        ],
      },
      next: "Connect the two halves, so the person who knows the answer can fix the page the person asking just read.",
    },
  ],
};
