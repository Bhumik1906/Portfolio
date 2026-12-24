# Updating the Portfolio

All editable content lives under `src/data/`. Most updates require editing a single TypeScript file without touching React components.

## 1. Add or Edit a Project

File: `src/data/projects.ts`

- Add a new object to `softwareProjects`.
- Set `publishStatus: "draft"` while working on it — drafts are excluded from the homepage, `/projects/[slug]`, and `sitemap.xml`.
- Change `publishStatus: "published"` and set `displayOrder` when ready to publish.
- Place screenshots inside `public/projects/` and reference them as `previewImage: "/projects/your-image.png"`.

## 2. Update Your Resume

Replace `public/resume/Bhumik-Shah-Resume.pdf` with your updated PDF. Every Resume button across the navbar, hero, command palette, and contact section links to `/resume/Bhumik-Shah-Resume.pdf`.

## 3. Add or Update Experience

File: `src/data/experience.ts`

- Edit or append an entry in `experiences`.
- Leave `duration: ""` if dates are not yet confirmed.

## 4. Update Skills & Evidence Links

File: `src/data/skills.ts`

- Categories: `programming`, `cs`, `development`, `data-infra`, `business-automation`, `creative`.
- Valid tiers: `"professional"`, `"project"`, `"academic"`, `"learning"`.
- Optional `evidence: { label, href }` links directly to internal sections (`#exp-tecnoprism`), project routes (`/projects/nomi`), or external URLs.

## 5. Update Achievements or Certifications

- Hackathons & qualifiers: `src/data/achievements.ts`
- Certifications & workshops: `src/data/certifications.ts` (include `verifyUrl` only when valid).

## 6. Update "Currently"

File: `src/data/research.ts`

- Edit `currentlyGroups` (`Building`, `Learning`, `Exploring`).
- Update `currentlyLastUpdated` with the real date you modified it.

## 7. Update Bio, Contact & Social Links

File: `src/data/personal.ts`

- Edit `heroHeadlineLine1`, `heroHeadlineLine2`, `aboutParagraphs`, `email`, `githubUrl`, `linkedinUrl`, or `videoPortfolioUrl`.

## 8. Verify Before Deploying

```bash
node --experimental-strip-types --test src/lib/splitBill.test.ts
npm run build
```

## 9. Deploy to Vercel (When Approved)

1. Push your branch/changes to `Bhumik1906/Portfolio` under `personal-portfolio/`.
2. Vercel project `bhumikshah` (Root Directory: `personal-portfolio`) will automatically build and deploy to `https://bhumikshah.vercel.app/`.
