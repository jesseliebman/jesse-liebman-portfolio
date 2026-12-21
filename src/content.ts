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
  principles: Principle[];
  projects: Project[];
  links: { label: string; url: string }[];
  dataNote: string;
  caseStudies: CaseStudy[];
}

export const site: Site = {
  name: "Jesse Liebman",
  title: "Senior Technical Product Manager and AI Product Manager",
  description:
    "Portfolio of Jesse Liebman, Senior Technical Product Manager and AI Product Manager. Three independent demo apps built with synthetic data, plus case studies.",
  thesis:
    "Strong product judgment plus AI-assisted technical execution produces software that is reliable, usable, and honest about its limits.",
  intro: [
    "I'm a Senior Technical Product Manager and AI Product Manager. I work where product decisions meet data, systems, and AI behavior: defining what a number means, what an assistant is allowed to claim, and how a team can tell when a result should not be trusted.",
    "This portfolio is three small applications that I specified, built with AI assistance, tested, and documented. Each one is a working demo, not a mockup, and each is built so you can inspect how it was decided as well as how it looks.",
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
        "Planned: a structured path from discovery to scored options, a recorded decision, and generated requirements.",
      status: "planned",
      accent: "#7a3bd1",
      demoUrl: null,
      repoUrl: "https://github.com/jesseliebman/productfoundry-ai",
      caseStudy: false,
      proves: "Turning ambiguity into decisions and requirements.",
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
          "42 automated tests pass, grouped by criterion, plus strict TypeScript typecheck and a clean production build (about 10 kB of gzipped JavaScript).",
          "Totals were checked against hand-computed sums, and a test shows ratio-of-sums differs from average-of-ratios on the dataset.",
          "Tests found a real bug during the build: an ungrouped query over zero rows did not raise the empty-result warning. It is fixed.",
          "A browser pass ran all seven example questions, the manual builder, and a markup-injection probe; I also found and fixed a horizontal-overflow bug at 375px.",
        ],
        gaps: [
          "Accessibility is only partly verified: no contrast measurement or screen-reader pass yet.",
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
          "Finish the accessibility audit and add automated browser tests.",
          "Swap in a real SQL engine in the browser, and an LLM-backed planner behind the same interface, with the validation layer unchanged.",
        ],
      },
    },
  ],
};
