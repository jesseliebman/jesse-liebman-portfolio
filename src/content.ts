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

export interface Decision {
  decision: string;
  options: string;
  chosen: string;
  why: string;
  cost: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  oneLiner: string;
  role: string;
  status: string;
  context: string[];
  problem: string[];
  users: { user: string; job: string; pain: string }[];
  goals: string[];
  nonGoals: string[];
  decisions: Decision[];
  built: string[];
  aiUse: { where: string[]; guardrails: string[]; notTrusted: string[] };
  verified: { facts: string[]; gaps: string[] };
  outcome: { worked: string[]; didnt: string[]; next: string[] };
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
      tagline: "Governed analytics and trustworthy AI-assisted reporting",
      summary:
        "Ask a plain-English question about a fictional retailer's orders. Get the result with its SQL, metric lineage, and a visible list of validation checks, or a clear refusal when the question can't be answered trustworthily.",
      status: "mvp-built",
      accent: "#0b5cd5",
      demoUrl: "https://jesseliebman.github.io/queryforge/",
      repoUrl: "https://github.com/jesseliebman/queryforge",
      caseStudy: true,
      proves: "Metric governance, validation design, and guardrails around an AI-style assistant.",
    },
    {
      slug: "productfoundry-ai",
      name: "ProductFoundry AI",
      tagline: "An AI-assisted product development and decision-making lab",
      summary:
        "Start from an ambiguous brief. Separate evidence from assumptions, define the problem, choose between options (follow or override a simulated AI recommendation), review traced requirements, try a prototype of what you kept, and export a validated decision record.",
      status: "mvp-built",
      accent: "#7a3bd1",
      demoUrl: "https://jesseliebman.github.io/productfoundry-ai/",
      repoUrl: "https://github.com/jesseliebman/productfoundry-ai",
      caseStudy: true,
      proves: "Turning ambiguity into evidence-based decisions, with human judgment and traceability kept visible.",
    },
    {
      slug: "capability-atlas",
      name: "Capability Atlas",
      tagline: "Interactive capability discovery and documentation",
      summary:
        "Planned: templated capability pages with live sample widgets and a publishing workflow preview.",
      status: "planned",
      accent: "#0e7c66",
      demoUrl: null,
      repoUrl: "https://github.com/jesseliebman/capability-atlas",
      caseStudy: false,
      proves: "Making capabilities and process legible to other teams.",
    },
  ],
  links: [
    { label: "GitHub", url: "https://github.com/jesseliebman" },
    { label: "Portfolio source", url: "https://github.com/jesseliebman/jesse-liebman-portfolio" },
  ],
  dataNote:
    "Every project here uses a fictional scenario and synthetic data, and was built independently. No employer code, data, documents, or branding is used.",
  caseStudies: [
    {
      slug: "queryforge",
      title: "QueryForge",
      oneLiner:
        "A governed-analytics demo where every answer carries its definitions, its SQL, and its checks, and unanswerable questions are refused.",
      role: "Product manager and AI-assisted builder",
      status: "MVP built; live demo available",
      context: [
        "Self-serve analytics and AI-assisted reporting both promise faster answers. The risk is the same in both: a fluent, confident number that rests on a definition nobody agreed to.",
        "QueryForge explores what a product that takes that risk seriously looks like, using a fictional online retailer (Lumen Outfitters) and a seeded synthetic dataset.",
      ],
      problem: [
        "Two analysts can ask for 'revenue' and get different numbers because gross, net, and refund treatment differ. An average of regional averages quietly replaces a true average. A metric still under review ends up in a board slide.",
        "An assistant that maps questions to queries makes this worse if it will answer anything: it hides the choices it made.",
      ],
      users: [
        { user: "Business stakeholder", job: "Get a number I can use in a decision", pain: "Can't tell if the number is trustworthy or what it includes" },
        { user: "Analyst / metric owner", job: "Keep definitions consistent", pain: "Definitions drift across reports; drafts leak into use" },
        { user: "Data platform lead", job: "Let people self-serve safely", pain: "Wants guardrails that hold no matter who or what writes the query" },
      ],
      goals: [
        "Every result shows what was understood, how it was computed, and which checks passed.",
        "Unsafe or undefined requests are blocked or refused with an explanation, never silently guessed.",
        "The guardrails work identically whether the query comes from rules, a person, or a future LLM.",
        "A visitor can see the point in about a minute with no setup.",
      ],
      nonGoals: [
        "A production BI tool, real data, user accounts, or free-form SQL.",
        "Claiming the assistant is an LLM. It is a rule-based planner, labeled as such.",
      ],
      decisions: [
        { decision: "Where the app runs", options: "Backend + database; Node server; static client app", chosen: "Static, in-browser", why: "Free hosting, instant demo, no secrets, nothing that can touch outside systems", cost: "Toy scale; displayed SQL is generated but not executed on a database" },
        { decision: "How queries are expressed", options: "Free-form SQL; structured spec", chosen: "Structured query spec", why: "Every number must come from a registry definition; makes validation total and injection impossible by construction", cost: "Less flexible than 'ask anything'; that limit is the point" },
        { decision: "The assistant", options: "Call an LLM API; rule-based planner behind an interface", chosen: "Rules behind a Planner interface", why: "No keys, no cost, reproducible tests; the trust story is the guardrails, which are identical either way", cost: "Fixed vocabulary; UI states plainly it is not an LLM" },
        { decision: "Unknown or undefined terms", options: "Best-effort guess; refuse", chosen: "Refuse with suggestions", why: "A wrong confident number is worse than no number in a governance product", cost: "Some answerable questions get refused" },
        { decision: "Ratio metrics", options: "Average per-group ratios; divide summed components", chosen: "Divide summed components", why: "Avoids the average-of-averages error; a test proves the two methods differ on this data", cost: "Ratios must reference simple sum/count metrics" },
        { decision: "Draft metrics", options: "Allow with a note; block", chosen: "Block, with an explicit override that adds a warning", why: "Shows the control working while keeping the human decision visible", cost: "One extra click for draft metrics" },
      ],
      built: [
        "A metric registry of nine metrics (owner, certified or draft status, definition, allowed dimensions, caveats) that is the single source for SQL, execution, lineage, and the UI.",
        "A validation engine with coded checks: pre-execution blocks (unknown metric, disallowed cut, bad filter, too many dimensions, draft metric) and post-execution checks (reconciliation to an independently computed total, small-sample warnings, empty results).",
        "A rule-based planner that maps questions to a query spec, records its assumptions, and refuses undefined terms such as 'profit'.",
        "An interactive UI: example questions, a manual query builder, result table and chart, generated SQL, lineage, and a plain list of pass/warn/fail checks.",
      ],
      aiUse: {
        where: [
          "AI assisted the implementation: scaffolding, test drafting, and documentation drafts, all reviewed and run before being kept.",
          "The product itself models the AI-assistant pattern (question to query) with a deterministic stand-in.",
        ],
        guardrails: [
          "The planner can only produce a structured spec over registry metrics.",
          "Validation runs on every spec regardless of origin. The planner never sets the draft override.",
          "Every result shows interpretation, assumptions, SQL, and checks.",
        ],
        notTrusted: [
          "I did not accept AI-written code without tests or a manual check.",
          "I did not let the assistant decide metric definitions; those are registry content with a named owner.",
        ],
      },
      verified: {
        facts: [
          "30 acceptance criteria were written before implementation, each numbered and testable.",
          "60 automated tests pass (42 on the core logic, grouped by criterion, and 18 accessibility tests), plus strict TypeScript typecheck and a clean production build (about 10 kB of gzipped JavaScript).",
          "Totals were checked against hand-computed sums, and a test shows ratio-of-sums differs from average-of-ratios on the dataset.",
          "Tests found a real bug during the build: an ungrouped query over zero rows did not raise the empty-result warning. It is fixed.",
          "A browser pass ran all seven example questions, the manual builder, and a markup-injection probe; I also found and fixed a horizontal-overflow bug at 375px.",
          "An accessibility pass added an axe-core audit (WCAG 2.x A and AA) over every UI state with zero violations, after showing the audit fails on a deliberately broken page. Operating the app with real keystrokes found two real problems, both fixed: the skip link did not move focus, and the whole results card was a live region that would have re-read every row on each query. Measured contrast is 5.76:1 or better, and there is no horizontal page scroll at 320px.",
        ],
        gaps: [
          "No testing with a real screen reader (NVDA, JAWS or VoiceOver) and no checks on real devices; screen-reader announcements are verified only as text in a status region.",
          "No automated browser end-to-end tests yet.",
          "The reconciliation check shares the per-row contribution function with execution, so it catches grouping bugs but not a wrong metric definition; hand-computed tests cover that.",
        ],
      },
      outcome: {
        worked: [
          "Refusal and blocking turned out to be the most persuasive part of the demo; the 'no' states make the 'yes' states believable.",
          "Writing acceptance criteria first kept the MVP narrow.",
        ],
        didnt: [
          "The fixed vocabulary makes the planner brittle on phrasing it hasn't seen.",
          "The simple bar chart is a stopgap; the table is the accessible source of truth.",
        ],
        next: [
          "Test with a real screen reader and add automated browser end-to-end tests.",
          "Swap in a real SQL engine in the browser, and an LLM-backed planner behind the same interface, with the validation layer unchanged.",
        ],
      },
    },
    {
      slug: "productfoundry-ai",
      title: "ProductFoundry AI",
      oneLiner:
        "A decision lab that takes an ambiguous brief to a traceable decision, requirements, and a prototype, with simulated AI drafts and recorded human judgment.",
      role: "Product manager and AI-assisted builder",
      status: "MVP built; live demo available",
      context: [
        "AI makes a product requirements document cheap to produce. It does not make it cheap to know whether the right problem was chosen, or who decided what and why.",
        "ProductFoundry explores a product where the decision is the deliverable: a fictional trail-planning app (Fernwood), a vague brief from leadership, and a path that requires evidence, options, and a recorded choice before any requirement exists.",
      ],
      problem: [
        "Teams jump from an idea to a document. Assumptions get written as facts, the reason for a choice is lost, and nobody can trace a requirement back to what justified it.",
        "AI drafting speeds this up and can make it worse: fluent text looks like a decision, so drafts get accepted without scrutiny.",
      ],
      users: [
        { user: "Product manager with an ambiguous brief", job: "Reach a defensible problem definition and decision", pain: "Opinions, assumptions, and data are mixed together" },
        { user: "Engineering or design partner", job: "Build from requirements they can trust", pain: "Can't tell why a requirement exists or what evidence supports it" },
        { user: "Leader reviewing a decision", job: "See what was decided, by whom, and what is still unproven", pain: "AI-assisted work hides which parts were machine-drafted" },
      ],
      goals: [
        "Requirements cannot exist before a problem is defined and an option is chosen with a rationale.",
        "Every AI draft can be accepted, modified, or rejected, with the reason recorded, and AI and human actions are visibly distinct.",
        "Every kept requirement traces to a problem, a decision, evidence, and an acceptance criterion.",
        "The whole journey runs with no account, API key, or paid service.",
      ],
      nonGoals: [
        "Live AI generation. All AI output is simulated and labeled as such.",
        "A general prototype builder, saved projects, collaboration, or integrations.",
      ],
      decisions: [
        { decision: "Overall shape", options: "One-screen PRD generator; guided journey with gates", chosen: "Six-step journey with gates", why: "The point is judgment under ambiguity; gates force problem, then decision, then requirements", cost: "More clicks; about three minutes to complete" },
        { decision: "The AI", options: "Live LLM; bundled model; deterministic scenario content", chosen: "Simulated, behind a Drafter interface", why: "No key, cost, or flakiness, and reproducible tests. The demonstration is the human-in-the-loop structure", cost: "Cannot respond to novel input; the UI says so plainly" },
        { decision: "What counts as evidence", options: "The scenario's answer key; the visitor's own classification", chosen: "The visitor's classification", why: "Ties later steps to the visitor's reasoning; a separate check flags evidence with no observation source", cost: "A visitor can mislabel and be warned, not stopped" },
        { decision: "AI recommendation", options: "Hidden scoring; transparent rule", chosen: "Rule: highest fit for the chosen problem, then lower effort", why: "Explainable and deterministic; overriding is allowed but needs a rationale of 20 or more characters", cost: "Simple rule; ignores cost nuances" },
        { decision: "Upstream changes", options: "Keep downstream work; reset it", chosen: "Reset dependent work", why: "Prevents stale citations and reviews that no longer trace to anything", cost: "A visitor can lose work by changing the problem" },
        { decision: "Prototype", options: "Visual builder; scripted simulations keyed to requirements", chosen: "Scripted simulations", why: "Genuinely interactive and reflects what was kept, without the scope of a design tool; rejecting a requirement removes its feature", cost: "Only the three scenario options have prototypes" },
      ],
      built: [
        "A pure, DOM-free state machine for the journey: immutable state, derived step gates, traced requirements, and a who-did-what summary.",
        "A validation engine with 13 coded checks across classification, evidence strength, decision rationale, decision-to-problem fit, requirement review, traceability, acceptance-criteria verification, risks, and wording. Failing checks block export; warnings do not.",
        "A synthetic scenario: 14 statements (evidence, assumptions, hypotheses), three problem framings, three solution options with tradeoffs and risks, and drafted requirements with Given/When/Then criteria. One AI suggestion is deliberately wrong.",
        "An interactive UI with a six-step flow, a phone-frame prototype of nine scripted behaviors, and a Markdown decision record with a traceability matrix.",
      ],
      aiUse: {
        where: [
          "AI assisted the implementation: scaffolding, test drafting, and documentation drafts, all reviewed and run before being kept.",
          "In the product, AI is modeled with deterministic, labeled scenario content behind a swappable interface.",
        ],
        guardrails: [
          "Every machine-drafted artifact carries a Simulated AI draft label; every human action carries a different one.",
          "Gates and checks require human rationale at the decision, override, and review points.",
          "Validation and export do not depend on where a draft came from.",
        ],
        notTrusted: [
          "The scenario includes an AI suggestion that treats a repeated opinion as evidence. The design assumes AI classification can be wrong.",
          "I did not accept AI-written implementation without tests or a browser check, and I did not let the build claim live generation.",
        ],
      },
      verified: {
        facts: [
          "35 acceptance criteria were written before implementation, along with the journey, the exclusions, and the technical approach.",
          "49 automated tests pass, including a scripted run of the whole journey for all nine problem and option combinations with no DOM.",
          "I drove the real interface through all six steps, including overriding the AI recommendation, each gate, and all three option prototypes, and exported a decision record.",
          "Manual verification found a real bug (later steps showed as complete before any work was done); it is fixed with a regression test.",
          "Measured contrast for the key color pairs is 5.76:1 or better (AA needs 4.5:1). Real Tab and Space keystrokes operate the controls with a visible focus ring, and there is no horizontal overflow at 375px on any step.",
        ],
        gaps: [
          "No screen-reader pass and no complete keyboard-only run of the journey and prototype yet.",
          "No automated browser end-to-end tests.",
          "One scripted scenario; the simulated AI cannot respond to novel input.",
        ],
      },
      outcome: {
        worked: [
          "Requiring a rationale at the decision and override points makes human judgment visible instead of implied.",
          "Letting rejected requirements disappear from the prototype makes the consequence of a decision concrete.",
        ],
        didnt: [
          "The journey takes about three minutes, longer than a skim.",
          "A single scripted scenario shows the structure well but not breadth.",
        ],
        next: [
          "Implement the Drafter interface with a real model while keeping validation and export unchanged.",
          "Complete the accessibility audit and add automated browser tests; add more scenarios and shareable decision records.",
        ],
      },
    },
  ],
};
