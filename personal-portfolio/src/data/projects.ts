export type PublicationState = "published" | "draft" | "archived";
export type DemoKey = "nomi-split" | "trashdash-sort";

export interface ProjectMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectLinks {
  live?: string;
  liveLabel?: string;
  source?: string;
  sourceLabel?: string;
}

export interface ProjectDecision {
  title: string;
  body: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  /** ISO YYYY-MM or YYYY-MM-DD for deterministic ordering (newest first). */
  date: string;
  year: string;
  domain: string;
  status: string;
  summary: string;
  problem: string;
  contribution: string;
  decision: ProjectDecision;
  tradeOff: ProjectDecision;
  evidence: string;
  technologies: string[];
  media?: ProjectMedia[];
  demoKey?: DemoKey;
  links: ProjectLinks;
  publicationState: PublicationState;
  /** Explicitly pin up to 3 featured projects on the homepage (1, 2, or 3). */
  featuredOrder?: 1 | 2 | 3;
  note?: string;
}

export const projectEntries: ProjectEntry[] = [
  {
    slug: "nomi",
    title: "Nomi",
    date: "2026-10",
    year: "2026",
    domain: "Finance software",
    status: "Live",
    summary:
      "A group expense tracker and bill splitter built to keep shared balances exact to the last paisa.",
    problem:
      "Three shares of ₹33.33 leave a ₹100 bill one paisa short. Ordinary rounded displays make shared totals drift, leaving friends guessing who absorbs the remainder.",
    contribution:
      "I designed the interface, wrote the TypeScript split logic in integer minor units (paise/cents), and connected the Next.js App Router frontend to Supabase.",
    decision: {
      title: "Separate storage from remainder allocation",
      body: "Storing amounts as integer paise prevents binary floating-point drift (such as 0.1 + 0.2). Even with exact decimals, 10,000 paise cannot divide evenly by 3 — so a separate allocation step distributes the leftover paise one at a time to the first participants, guaranteeing the displayed shares always equal the total.",
    },
    tradeOff: {
      title: "Deterministic first-participant remainder",
      body: "Giving the extra paisa to Person 1 (or the first k participants) is simple to verify and keeps results predictable. The trade-off is a slight bias across repeated identical splits; rotating the remainder by bill history would be a cleaner long-term rule.",
    },
    evidence:
      "Unit-tested integer allocation covering ₹100/3, ₹100/4, ₹10.01/4, and ₹0.01/2, plus the public Nomi web app and repository.",
    technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Supabase"],
    demoKey: "nomi-split",
    links: {
      live: "https://nomi-finance.vercel.app/",
      liveLabel: "Open Nomi",
      source: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
      sourceLabel: "Source on GitHub",
    },
    publicationState: "published",
    featuredOrder: 1,
    note: "The embedded calculator runs locally in your browser with no login, database, or transmitted data.",
  },
  {
    slug: "trashdash",
    title: "TrashDash",
    date: "2026-08",
    year: "2026",
    domain: "Interactive web app",
    status: "Live",
    summary:
      "A browser game where players sort 16 everyday items into four waste bins and get immediate feedback after each choice.",
    problem:
      "Everyday waste sorting involves quick judgment calls — battery, peel, greasy box, bottle — yet most recycling guidance sits inside static charts people rarely revisit.",
    contribution:
      "I built the browser game during the Bolt AI Hackathon (using AI-assisted development tools; the running game itself uses no AI model), covering the four-bin rules, eco-facts, and quiz flow.",
    decision: {
      title: "One sorting handler for touch, mouse and keyboard",
      body: "Dragging an item onto a bin, tapping an item then a bin, or pressing the matching number key all call the same bin-matching check. That keeps scoring, feedback, and eco-facts consistent across phones and desktops without duplicating rules.",
    },
    tradeOff: {
      title: "Vanilla HTML, CSS and JavaScript",
      body: "Skipping a framework kept the game lightweight and fast to ship during a short hackathon window. The trade-off is manual DOM state management, which would grow brittle if shared leaderboards or multi-stage campaigns were added later.",
    },
    evidence:
      "4 waste categories, 16 item types, and 20+ quiz questions running live on Vercel and inspectable inside the TrashDash folder on GitHub.",
    technologies: ["HTML", "CSS", "JavaScript"],
    media: [
      {
        src: "/projects/trashdash-preview.png",
        alt: "TrashDash browser game interface showing the interactive waste sorting screen and four labeled bins.",
        width: 1280,
        height: 800,
        caption: "TrashDash — sorting 16 everyday items across four bins.",
      },
    ],
    demoKey: "trashdash-sort",
    links: {
      live: "https://trashdash-red.vercel.app/",
      liveLabel: "Play TrashDash",
      source:
        "https://github.com/Bhumik1906/Hackathons/tree/main/BOLT.AI%20Hackathon/TrashDash",
      sourceLabel: "Project folder on GitHub",
    },
    publicationState: "published",
    featuredOrder: 2,
    note: "Built for educational practice. No measured learning outcomes are claimed.",
  },
];

// Re-export pure selection helpers for backward compatibility across app routes.
export {
  getFeaturedProjects,
  getIndexProjects,
  getProjectBySlugFrom,
  getVisibleProjects,
  getSitemapProjectSlugs,
  searchProjects,
} from "../lib/projects";

import {
  getFeaturedProjects as _getFeatured,
  getIndexProjects as _getIndex,
  getProjectBySlugFrom as _getBySlug,
  getVisibleProjects as _getVisible,
  getSitemapProjectSlugs as _getSitemap,
} from "../lib/projects";

const includeDraftsInCurrentEnv = process.env.NODE_ENV !== "production";

export function getPublishedProjects(): ProjectEntry[] {
  return _getVisible(projectEntries, { includeDrafts: false });
}

export function getVisibleProjectList(): ProjectEntry[] {
  return _getVisible(projectEntries, {
    includeDrafts: includeDraftsInCurrentEnv,
  });
}

export function getHomepageFeatured(): ProjectEntry[] {
  return _getFeatured(projectEntries, {
    includeDrafts: includeDraftsInCurrentEnv,
  });
}

export function getHomepageIndex(): ProjectEntry[] {
  return _getIndex(projectEntries, {
    includeDrafts: includeDraftsInCurrentEnv,
  });
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return _getBySlug(projectEntries, slug, {
    includeDrafts: includeDraftsInCurrentEnv,
  });
}

export function getProductionSitemapSlugs(): string[] {
  return _getSitemap(projectEntries);
}
