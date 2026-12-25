# Bhumik Shah — Personal Portfolio 3.0

Personal portfolio for **Bhumik Shah** (B.Tech CSBS, PDEU, 2024–2028) built at the intersection of engineering, finance, business, and creativity.

- **Personal Portfolio:** https://bhumikshah.vercel.app/
- **Separate Creative Portfolio (Video & Motion):** https://bhumik1906.vercel.app/
- **GitHub:** https://github.com/Bhumik1906

## Architecture & Key Features

- **Adaptive Performance Engine (`src/components/performance/`):** Four rendering modes (`Ultra`, `Balanced`, `Lite`, `Minimal`) with automatic capability detection, FPS monitoring with cooldown, reduced-motion respect, tab-visibility pausing, and a bottom-right manual quality control persisted in `localStorage`.
- **Signature 3D Experience (`SignatureSculpture.tsx`):** Single shared Three.js WebGL canvas, dynamically lazy-loaded, reacts to pointer, scroll, and active discipline (`Engineering`, `Finance`, `Business`, `Creativity`), with clean resource disposal, context-loss handling, and a static SVG fallback.
- **Adaptive Cursor & Pooled Mouse Trail (`AdaptiveCursor.tsx`):** Pre-allocated particle pool, zero React re-renders per frame, auto-stops RAF when idle, disabled on touch devices and minimal/reduced modes.
- **Dark & Light Themes (`ThemeContext.tsx`):** Near-black obsidian + cobalt accent (`#5EA3FF`) and warm architectural light mode (`#F6F5F1` + `#1D56B8`).
- **Custom Interlocking BS Monogram (`BSLogo.tsx`):** Clicking 5× toggles a discoverable blueprint grid overlay.
- **Product Exhibition & Case Studies:**
  - **Nomi** (`/projects/nomi`): Exact integer minor-unit bill-splitting demo (`src/lib/splitBill.ts` + 6 unit tests). No misleading live login link is shown until public access is enabled.
  - **TrashDash** (`/projects/trashdash`): Verified live link (`https://trashdash-red.vercel.app/`), direct GitHub folder link (`BOLT.AI Hackathon/TrashDash`), and interactive 4-bin sorting sample with scoped keyboard controls (`1–4`).
- **Engineering Playground (`/playground`):** Sorting algorithm visualizer, compound growth simulator (educational illustration), and conceptual RPA invoice workflow visualizer.
- **Skill Constellation (`SkillConstellation.tsx`):** Interactive SVG discipline graph paired with a conventional tier-filterable skill list linked to real evidence.
- **Recruiter Mode (`/recruiter`):** Zero-WebGL, print-friendly executive summary with PDF résumé download.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-accessible navigation, theme switch, résumé, copy email, and external links.

## Local Development & Verification

```bash
npm install
npm run dev
node --experimental-strip-types --test src/lib/splitBill.test.ts
npm run lint
npm run build
```

See [UPDATING.md](./UPDATING.md) for content maintenance instructions.
