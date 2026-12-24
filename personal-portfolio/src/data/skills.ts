export type SkillTier = "professional" | "project" | "academic" | "learning";

export interface SkillItem {
  name: string;
  tier: SkillTier;
  evidence?: {
    label: string;
    href: string;
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  secondary?: boolean;
  skills: SkillItem[];
}

export const skillTierMeta: Record<
  SkillTier,
  { label: string; dot: string; text: string; bg: string; border: string }
> = {
  professional: {
    label: "Professional Experience",
    dot: "#0F5C4D",
    text: "#0F5C4D",
    bg: "#E8F2EF",
    border: "rgba(15, 92, 77, 0.28)",
  },
  project: {
    label: "Project Experience",
    dot: "#1D4ED8",
    text: "#1E40AF",
    bg: "#EFF6FF",
    border: "rgba(29, 78, 216, 0.24)",
  },
  academic: {
    label: "Academic Knowledge",
    dot: "#B45309",
    text: "#92400E",
    bg: "#FFFBEB",
    border: "rgba(180, 83, 9, 0.24)",
  },
  learning: {
    label: "Currently Learning",
    dot: "#6B7280",
    text: "#4B5262",
    bg: "#F3F1EC",
    border: "rgba(17, 19, 24, 0.14)",
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    shortTitle: "Programming",
    description: "Core languages applied across coursework, OOP practice, and web builds.",
    skills: [
      { name: "C", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "C++", tier: "academic", evidence: { label: "OOP in C++ Repo", href: "https://github.com/Bhumik1906/OOP-in-CPP" } },
      { name: "JavaScript", tier: "project", evidence: { label: "TrashDash", href: "/projects/trashdash" } },
      { name: "SQL", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Python", tier: "learning", evidence: { label: "Python Projects", href: "https://github.com/Bhumik1906/Python-Projects" } },
      { name: "Java", tier: "learning" },
    ],
  },
  {
    id: "cs",
    title: "Computer Science",
    shortTitle: "CS Core",
    description: "Undergraduate foundations from the B.Tech CSBS curriculum at PDEU.",
    skills: [
      { name: "Data Structures & Algorithms", tier: "learning", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Object-Oriented Programming", tier: "academic", evidence: { label: "OOP in C++ Repo", href: "https://github.com/Bhumik1906/OOP-in-CPP" } },
      { name: "Database Management Systems", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Operating Systems", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Computer Networks", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Software Engineering", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
    ],
  },
  {
    id: "development",
    title: "Development",
    shortTitle: "Development",
    description: "Front-end and full-stack web technologies used in shipped projects.",
    skills: [
      { name: "HTML5", tier: "project", evidence: { label: "TrashDash", href: "/projects/trashdash" } },
      { name: "CSS3", tier: "project", evidence: { label: "TrashDash", href: "/projects/trashdash" } },
      { name: "Responsive Web Design", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "JavaScript", tier: "project", evidence: { label: "TrashDash", href: "/projects/trashdash" } },
      { name: "React", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "Next.js", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "TypeScript", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "Tailwind CSS", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "Node.js", tier: "learning" },
      { name: "REST APIs", tier: "learning" },
    ],
  },
  {
    id: "data-infra",
    title: "Databases & Infrastructure",
    shortTitle: "Data & Cloud",
    description: "Relational databases, cloud fundamentals, version control, and deployment.",
    skills: [
      { name: "MySQL", tier: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "PostgreSQL", tier: "learning" },
      { name: "Supabase", tier: "project", evidence: { label: "Nomi", href: "/projects/nomi" } },
      { name: "GitHub", tier: "project", evidence: { label: "@Bhumik1906", href: "https://github.com/Bhumik1906" } },
      { name: "Vercel", tier: "project", evidence: { label: "Nomi & TrashDash", href: "#work" } },
      { name: "AWS Fundamentals", tier: "academic", evidence: { label: "AWS Essentials", href: "#achievements" } },
      { name: "Cloud Computing", tier: "academic", evidence: { label: "AWS Essentials", href: "#achievements" } },
    ],
  },
  {
    id: "business-automation",
    title: "Business & Automation",
    shortTitle: "Automation & Biz",
    description: "Process automation internship work paired with business analysis training.",
    skills: [
      { name: "Automation Anywhere", tier: "professional", evidence: { label: "Tecnoprism Internship", href: "#exp-tecnoprism" } },
      { name: "Robotic Process Automation", tier: "professional", evidence: { label: "Tecnoprism Internship", href: "#exp-tecnoprism" } },
      { name: "Business Process Automation", tier: "professional", evidence: { label: "Tecnoprism Internship", href: "#exp-tecnoprism" } },
      { name: "Workflow Automation", tier: "professional", evidence: { label: "Tecnoprism Internship", href: "#exp-tecnoprism" } },
      { name: "Business Analysis", tier: "academic", evidence: { label: "Coursera Guided Project", href: "https://coursera.org/verify/RDD40J7EJV0L" } },
      { name: "Business Process Management", tier: "academic", evidence: { label: "Coursera Guided Project", href: "https://coursera.org/verify/RDD40J7EJV0L" } },
      { name: "Client Management", tier: "professional", evidence: { label: "50+ Freelance Clients", href: "#exp-freelance" } },
      { name: "Microsoft Excel", tier: "academic" },
    ],
  },
  {
    id: "creative",
    title: "Creative Technologies",
    shortTitle: "Creative (Secondary)",
    description: "Commercial creative tools applied across freelancing and university roles.",
    secondary: true,
    skills: [
      { name: "Adobe Premiere Pro", tier: "professional", evidence: { label: "Creative Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Adobe After Effects", tier: "professional", evidence: { label: "Creative Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Adobe Photoshop", tier: "professional", evidence: { label: "Freelancing & GFG", href: "#exp-gfg" } },
      { name: "Adobe Illustrator", tier: "professional", evidence: { label: "GFG PDEU", href: "#exp-gfg" } },
      { name: "Motion Graphics", tier: "professional", evidence: { label: "Creative Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Video Editing", tier: "professional", evidence: { label: "Creative Portfolio", href: "https://bhumik1906.vercel.app/" } },
    ],
  },
];
