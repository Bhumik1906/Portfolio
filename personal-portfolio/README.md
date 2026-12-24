# Bhumik Shah — Personal Portfolio

Personal portfolio for **Bhumik Shah** (B.Tech CSBS, PDEU, 2024–2028) focused on software development, business automation, and financial technology.

- **Live Personal Portfolio:** https://bhumikshah.vercel.app/
- **Separate Creative Portfolio (Video & Motion):** https://bhumik1906.vercel.app/
- **GitHub:** https://github.com/Bhumik1906

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + Instrument Serif / Inter / JetBrains Mono
- Framer Motion + Lenis smooth scrolling
- Node built-in test runner (`node --test`) for utility verification

## Key Features

- Warm editorial design distinct from the dark creative portfolio.
- **Interactive Project Demonstrations:**
  - **Nomi:** Exact integer minor-unit bill-splitting demo (`src/lib/splitBill.ts` + unit tests).
  - **TrashDash:** Authentic 4-bin sorting mini-demo using verified game items.
- **Dedicated Case Study Routes:** `/projects/nomi` and `/projects/trashdash` (draft projects stay hidden from pages and `sitemap.xml`).
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Quick navigation and actions across desktop & mobile.
- **Dynamic OG Image:** `src/app/opengraph-image.tsx` (`1200 × 630`).
- **Skills Explorer:** 6 curated categories, 4 honest tiers (`Professional Experience`, `Project Experience`, `Academic Knowledge`, `Currently Learning`), linked to evidence.
- **Currently Section:** Editable `Building`, `Learning`, and `Exploring` lists with last-updated date.

## Local Development & Verification

```bash
npm install
npm run dev
node --experimental-strip-types --test src/lib/splitBill.test.ts
npm run build
```

See [UPDATING.md](./UPDATING.md) for step-by-step maintenance instructions.
