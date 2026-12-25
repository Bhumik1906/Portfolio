# Bhumik Shah — Work Index

Personal portfolio of **Bhumik Shah** (B.Tech in Computer Science and Business Systems, Pandit Deendayal Energy University, 2024–2028).

- **Live Portfolio:** https://bhumikshah.vercel.app/
- **Separate Editing Desk (external):** https://bhumik1906.vercel.app/
- **GitHub:** https://github.com/Bhumik1906

## Concept & Design

- **Cover (`#080808` / `#F6F5F0` / `#6F63E9`):** Two-line `BHUMIK / SHAH` masthead with an original violet printer's flower mark (`PrintersFlower.tsx` + `src/app/icon.svg`) and a pure CSS 3D three-panel accordion-fold guide (**Bhumik’s Work Index**) with nested hinges, local ±5° tilt, short violet pencil stroke near the guide only, and zero Three.js runtime on the homepage.
- **Selected Work (`#DCDDE5`):** Pale-grey editorial band with a perforated top edge and sticky desktop heading. Shows up to 3 explicitly featured projects plus a compact, deterministically ordered Work Index for the rest.
- **Route Transition:** Perforated violet vertical sheet wipe (`RouteTransition.tsx`) on genuine internal route changes with immediate navigation, hard timeout failsafe, and bypass for hash links, downloads, external URLs, reduced motion, and `/recruiter`.
- **Single Source of Truth (`src/data/projects.ts` + `src/lib/projects.ts`):** Derives the homepage, case studies (`/projects/[slug]`), command palette (`Ctrl+K`), recruiter summary (`/recruiter`), and `sitemap.xml`.

## Managing Projects

All project entries live in **`src/data/projects.ts`**. The hero guide is completely independent of this collection — removing any project leaves the opening intact.

### Add a project

Append an object to `projectEntries` in `src/data/projects.ts` (optional media goes in `public/projects/`):

```ts
// Example entry (not published unless added to projectEntries with publicationState: "published")
{
  slug: "example-tool",
  title: "Example Tool",
  date: "2027-01",
  year: "2027",
  domain: "Automation",
  status: "Live",
  summary: "One-line summary of what the tool does.",
  problem: "The concrete problem that motivated the build.",
  contribution: "What you personally designed and implemented.",
  decision: {
    title: "Key engineering decision",
    body: "Why you chose this approach.",
  },
  tradeOff: {
    title: "Trade-off accepted",
    body: "What limitation comes with that decision.",
  },
  evidence: "Repository, tests, or live link verifying the work.",
  technologies: ["TypeScript", "Next.js"],
  links: {
    source: "https://github.com/Bhumik1906/example-tool",
    sourceLabel: "Source on GitHub",
  },
  publicationState: "draft", // visible only in local dev preview
}
```

### Feature, reorder, unpublish, or update

- **Feature on homepage:** set `featuredOrder: 1 | 2 | 3` (maximum 3 featured entries are displayed). Omit `featuredOrder` to list the project in the compact Work Index below featured spreads.
- **Reorder:** featured entries sort by `featuredOrder`; index entries sort newest `date` first, then `slug`.
- **Unpublish / hide:** set `publicationState: "draft"` (local preview only) or `"archived"` (hidden everywhere, including production pages, search, and `sitemap.xml`).
- **Specialized interactive demo:** add an optional `demoKey` registered in `src/components/projects/DemoRegistry.tsx`. Standard projects need no demo entry.

## Local Development & Verification

```bash
npm install
npm run dev
node --experimental-strip-types --test src/lib/splitBill.test.ts src/lib/projects.test.ts
npx tsc --noEmit
npm run lint
npm run build
```
