# Bhumik Shah — Personal Portfolio

Multidisciplinary personal portfolio showcasing software development, robotic process automation, financial technology interests, video editing, and motion graphics.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, and **Lenis**.

Live site: https://bhumik1906.vercel.app/

## Project Structure

```
src/
  app/
    layout.tsx        # SEO metadata, Open Graph, Person JSON-LD schema
    globals.css       # Design system tokens, cursor & animation styles
    page.tsx          # Main portfolio assembly
    sitemap.ts        # Dynamic sitemap
    robots.ts         # Robots.txt configuration
  components/
    Navigation.tsx
    Hero.tsx / HeroScene.tsx
    About.tsx
    WorkShowcase.tsx
    CaseStudyModal.tsx
    ExperienceSection.tsx
    SkillsExplorer.tsx
    EducationSection.tsx
    AchievementsSection.tsx
    CertificationsSection.tsx
    CurrentlyExploring.tsx
    Contact.tsx
    Footer.tsx
    CustomCursor.tsx
    SmoothScroll.tsx
    ui/
  data/
    personal.ts       # Identity, contact, nav links, stats
    projects.ts       # Software projects, case studies & videos
    experience.ts     # Internships, freelancing & leadership roles
    skills.ts         # 9 categories, 3 tiers & evidence links
    education.ts      # University & school education
    achievements.ts   # Hackathons & qualifiers
    certifications.ts # Courses, workshops & seminars
    research.ts       # Currently Exploring & future research
    portfolio.ts      # Compatibility re-exports
public/
  projects/           # Authentic project preview screenshots
  resume/             # Resume PDF (/resume/Bhumik-Shah-Resume.pdf)
  videos/             # Compressed MP4 showcase reels
```

## Common Updates

- **Add a new project:** Add an entry to `softwareProjects` or `videoProjects` in `src/data/projects.ts` and place any screenshots/videos in `public/projects/` or `public/videos/`. Keep `visible: false` while a project is still in progress.
- **Update skills:** Edit `skillCategories` in `src/data/skills.ts`. Use `level: "applied" | "academic" | "learning"` and optional `evidence: { label, href }`.
- **Update experience:** Edit `experiences` in `src/data/experience.ts`.
- **Update resume:** Replace `public/resume/Bhumik-Shah-Resume.pdf` (or update `resumeUrl` in `src/data/personal.ts`).
- **Add certificates:** Add entries to `certifications` in `src/data/certifications.ts`.

## Development

```bash
npm install
npm run dev
npm run build
```

## Rollback Backup

The pre-transformation portfolio is backed up on GitHub under:
- Branch: `backup-v1-before-transform`
- Tag: `v1-backup`

```bash
git checkout backup-v1-before-transform
```
