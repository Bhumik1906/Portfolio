export type ProjectStatus = "draft" | "in_development" | "published" | "archived";
export type LiveLinkStatus = "public" | "protected" | "none";

export interface SoftwareProject {
  id: string;
  slug: string;
  title: string;
  spreadHeadline: string;
  spreadSummary: string;
  category: string;
  publishStatus: ProjectStatus;
  displayOrder: number;
  year: string;
  stackLine: string;
  technologies: string[];
  interactionType?: "nomi-split" | "trashdash-bin";
  /** Verified live URL and its signed-out accessibility status (single source of truth). */
  liveUrl?: string;
  liveStatus: LiveLinkStatus;
  /** Verified public source URL (direct project folder when inside a monorepo). */
  sourceUrl?: string;
  sourceLabel?: string;
  /** Case study content kept concise (~under 350 words). */
  caseStudy?: {
    problem: string;
    contribution: string;
    decision: {
      title: string;
      body: string;
    };
    tradeOff: {
      title: string;
      body: string;
    };
    note?: string;
  };
}

export const softwareProjects: SoftwareProject[] = [
  {
    id: "w1",
    slug: "nomi",
    title: "Nomi",
    spreadHeadline: "Where does the last paisa go?",
    spreadSummary:
      "Three shares of ₹33.33 leave a ₹100 bill one paisa short. I calculate in whole paise and distribute the remainder so the shares add up.",
    category: "Expense splitting",
    publishStatus: "published",
    displayOrder: 1,
    year: "2026",
    stackLine: "Next.js · TypeScript · Supabase",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    interactionType: "nomi-split",
    // Verified signed out on 2026-12-25: https://nomi-finance.vercel.app/ returns Vercel Login.
    // Keep public live links omitted until access is opened publicly.
    liveUrl: "https://nomi-finance.vercel.app/",
    liveStatus: "protected",
    sourceUrl: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    sourceLabel: "Source on GitHub",
    caseStudy: {
      problem:
        "When friends split a bill equally, displaying rounded rupee shares often breaks the sum. For ₹100 split three ways, three shares of ₹33.33 total ₹99.99 — one paisa disappears.",
      contribution:
        "I designed the calm expense-splitting interface, wrote the TypeScript allocation logic in integer minor units, and wired up the Next.js and Supabase application structure.",
      decision: {
        title: "Separate storage from allocation",
        body: "Even exact decimal arithmetic cannot divide 10,000 paise evenly by 3. Storing amounts as integer paise avoids binary floating-point drift (such as 0.1 + 0.2), while an explicit allocation step distributes the remaining paise — one paisa each to the first participants — so displayed shares always sum exactly to the bill.",
      },
      tradeOff: {
        title: "First-participant remainder rule",
        body: "Assigning the extra paisa deterministically to Person 1 (or the first k people) is simple, predictable, and easy to audit, though it slightly favors later participants across many identical splits. A future enhancement could rotate the remainder by user history or bill payer.",
      },
      note: "The interactive calculator on this page runs completely locally in your browser with no login, database, or transmitted data.",
    },
  },
  {
    id: "w2",
    slug: "trashdash",
    title: "TrashDash",
    spreadHeadline: "Which bin gets a used battery?",
    spreadSummary:
      "I built a browser game where players sort 16 everyday items into four bins and get feedback after each choice.",
    category: "Browser game",
    publishStatus: "published",
    displayOrder: 2,
    year: "2026",
    stackLine: "HTML · CSS · JavaScript",
    technologies: ["HTML", "CSS", "JavaScript"],
    interactionType: "trashdash-bin",
    // Verified signed out on 2026-12-25: returns HTTP 200 ("TrashDash — Sort Smart. Save Earth.")
    liveUrl: "https://trashdash-red.vercel.app/",
    liveStatus: "public",
    // Verified signed out on 2026-12-25: direct TrashDash subfolder inside Hackathons repo
    sourceUrl: "https://github.com/Bhumik1906/Hackathons/tree/main/BOLT.AI%20Hackathon/TrashDash",
    sourceLabel: "Project folder on GitHub",
    caseStudy: {
      problem:
        "Everyday waste sorting is full of quick decisions — battery, peel, greasy box, bottle — yet most recycling guidance is buried in static charts that people rarely revisit.",
      contribution:
        "I built the browser game during the Bolt AI Hackathon (using AI-assisted development tools; the running game itself uses no AI model), covering the four-bin sorting rules, feedback notes, and quiz flow.",
      decision: {
        title: "One sorting handler for touch, mouse, and keyboard",
        body: "In TrashDash, every item is evaluated by the same bin-matching check regardless of input method: dragging onto a bin, tapping an item then a bin, or pressing the matching number key. That keeps feedback, scoring, and eco-facts consistent across phones and desktops without duplicating game rules.",
      },
      tradeOff: {
        title: "Vanilla HTML, CSS, and JavaScript",
        body: "Skipping a front-end framework kept the build fast and dependency-free for a short hackathon window. The trade-off is manual DOM state management, which would become harder to maintain if multi-level campaigns or shared leaderboards were added later.",
      },
      note: "TrashDash includes 4 waste categories, 16 item types, and 20+ quiz questions. No measured learning outcomes are claimed here.",
    },
  },
  // Unpublished / Draft entries — excluded from public pages and sitemap.
  {
    id: "future-stockbridge",
    slug: "stockbridge",
    title: "StockBridge",
    spreadHeadline: "",
    spreadSummary: "",
    category: "Financial Technology",
    publishStatus: "draft",
    displayOrder: 10,
    year: "2026",
    stackLine: "",
    technologies: [],
    liveStatus: "none",
  },
];

export function getPublishedProjects(): SoftwareProject[] {
  return softwareProjects
    .filter((p) => p.publishStatus === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): SoftwareProject | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function hasPublicLiveLink(project: SoftwareProject): boolean {
  return project.liveStatus === "public" && Boolean(project.liveUrl);
}
