export type SkillLevel = "applied" | "academic" | "learning";

export interface SkillItem {
  name: string;
  level: SkillLevel;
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
  skills: SkillItem[];
}

export const skillLevelMeta: Record<
  SkillLevel,
  { label: string; dot: string; text: string; border: string; bg: string }
> = {
  applied: {
    label: "Applied Professionally",
    dot: "#10b981",
    text: "#6ee7b7",
    border: "rgba(16, 185, 129, 0.3)",
    bg: "rgba(16, 185, 129, 0.08)",
  },
  academic: {
    label: "Academic & Project Experience",
    dot: "#6c63ff",
    text: "#a5b4fc",
    border: "rgba(108, 99, 255, 0.3)",
    bg: "rgba(108, 99, 255, 0.08)",
  },
  learning: {
    label: "Currently Learning",
    dot: "#94a3b8",
    text: "#cbd5e1",
    border: "rgba(255, 255, 255, 0.14)",
    bg: "rgba(255, 255, 255, 0.03)",
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    shortTitle: "Programming",
    description: "Core languages used for coursework, problem-solving, and web development.",
    skills: [
      { name: "C", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "C++", level: "academic", evidence: { label: "OOP in C++ Repo", href: "https://github.com/Bhumik1906/OOP-in-CPP" } },
      { name: "JavaScript", level: "academic", evidence: { label: "TrashDash", href: "#project-trashdash" } },
      { name: "Python", level: "learning", evidence: { label: "Python Projects", href: "https://github.com/Bhumik1906/Python-Projects" } },
      { name: "Java", level: "learning" },
    ],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    shortTitle: "CS Core",
    description: "Foundational engineering concepts from the CSBS undergraduate curriculum.",
    skills: [
      { name: "Object-Oriented Programming", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Data Structures & Algorithms", level: "learning", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Database Management Systems", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Operating Systems", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Computer Networks", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "Software Engineering", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "SDLC", level: "academic" },
      { name: "Networking Protocols", level: "academic" },
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    shortTitle: "Web Dev",
    description: "Front-end interfaces, responsive layouts, and modern web application development.",
    skills: [
      { name: "HTML5", level: "academic", evidence: { label: "TrashDash", href: "#project-trashdash" } },
      { name: "CSS3", level: "academic", evidence: { label: "TrashDash", href: "#project-trashdash" } },
      { name: "JavaScript", level: "academic", evidence: { label: "TrashDash", href: "#project-trashdash" } },
      { name: "Responsive Web Design", level: "academic", evidence: { label: "Nomi", href: "#project-nomi" } },
      { name: "Front-End Development", level: "academic", evidence: { label: "Nomi", href: "#project-nomi" } },
      { name: "CSS Flexbox", level: "academic" },
      { name: "CSS Grid", level: "academic" },
      { name: "CSS Animations", level: "academic" },
      { name: "Node.js (Fundamentals)", level: "learning" },
      { name: "React.js", level: "learning", evidence: { label: "Nomi", href: "#project-nomi" } },
      { name: "REST APIs", level: "learning" },
      { name: "Backend Development", level: "learning" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    shortTitle: "Databases",
    description: "Relational modeling, querying, and structured data management.",
    skills: [
      { name: "SQL", level: "academic", evidence: { label: "PDEU Coursework", href: "#education" } },
      { name: "MySQL", level: "academic" },
      { name: "Relational Databases", level: "academic" },
      { name: "CRUD Operations", level: "academic" },
      { name: "SQL Joins", level: "academic" },
      { name: "Database Schema Design", level: "academic" },
      { name: "PostgreSQL", level: "learning" },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    shortTitle: "Automation",
    description: "Practical robotic process automation and workflow optimization.",
    skills: [
      { name: "Automation Anywhere", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Robotic Process Automation", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Workflow Automation", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Business Process Automation", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Bot Development", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Process Analysis", level: "applied", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud & Development Tools",
    shortTitle: "Cloud & Tools",
    description: "Platforms used for cloud fundamentals, version control, and deployment.",
    skills: [
      { name: "AWS (Fundamentals)", level: "academic", evidence: { label: "AWS Essentials", href: "#cert-aws" } },
      { name: "Cloud Computing", level: "academic", evidence: { label: "AWS Essentials", href: "#cert-aws" } },
      { name: "GitHub", level: "academic", evidence: { label: "Bhumik1906", href: "https://github.com/Bhumik1906" } },
      { name: "Vercel", level: "academic", evidence: { label: "Live Projects", href: "#work" } },
    ],
  },
  {
    id: "business-analytics",
    title: "Business & Analytics",
    shortTitle: "Business",
    description: "Connecting technical systems to structured business reasoning and analysis.",
    skills: [
      { name: "Business Analysis", level: "academic", evidence: { label: "Coursera Certificate", href: "#cert-coursera" } },
      { name: "Business Process Management", level: "academic", evidence: { label: "Coursera Certificate", href: "#cert-coursera" } },
      { name: "Business Process Analysis", level: "academic", evidence: { label: "Tecnoprism RPA", href: "#exp-tecnoprism" } },
      { name: "Client Management", level: "applied", evidence: { label: "Freelancing (50+ Clients)", href: "#exp-freelance" } },
      { name: "Analytical Thinking", level: "academic" },
      { name: "Problem Solving", level: "academic" },
      { name: "Data Analysis (Foundational)", level: "learning" },
      { name: "Statistical Methods (Foundational)", level: "academic", evidence: { label: "PDEU Workshop", href: "#cert-python" } },
      { name: "Microsoft Excel", level: "academic" },
    ],
  },
  {
    id: "video-creative",
    title: "Video & Creative Technologies",
    shortTitle: "Video & Creative",
    description: "Production tools applied across 50+ freelance clients and university leadership.",
    skills: [
      { name: "Adobe Premiere Pro", level: "applied", evidence: { label: "Video Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Adobe After Effects", level: "applied", evidence: { label: "Video Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Adobe Photoshop", level: "applied", evidence: { label: "Freelancing & GFG", href: "#exp-gfg" } },
      { name: "Adobe Illustrator", level: "applied", evidence: { label: "GFG PDEU", href: "#exp-gfg" } },
      { name: "Canva", level: "applied", evidence: { label: "GFG PDEU", href: "#exp-gfg" } },
      { name: "Video Editing", level: "applied", evidence: { label: "Video Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Motion Graphics", level: "applied", evidence: { label: "Video Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Kinetic Typography", level: "applied", evidence: { label: "Video Portfolio", href: "https://bhumik1906.vercel.app/" } },
      { name: "Visual Storytelling", level: "applied" },
      { name: "Thumbnail Design", level: "applied", evidence: { label: "Freelancing", href: "#exp-freelance" } },
      { name: "Graphic Design", level: "applied", evidence: { label: "GFG PDEU", href: "#exp-gfg" } },
    ],
  },
  {
    id: "content-comm",
    title: "Content & Communication",
    shortTitle: "Communication",
    description: "Supporting skills developed through creator collaborations and team roles.",
    skills: [
      { name: "Client Communication", level: "applied", evidence: { label: "Freelancing", href: "#exp-freelance" } },
      { name: "Content Creation", level: "applied" },
      { name: "Content Writing", level: "academic" },
      { name: "Social Media Management", level: "academic" },
      { name: "YouTube Content Optimisation", level: "applied" },
      { name: "Instagram Growth Strategy", level: "academic" },
      { name: "Audience Engagement", level: "academic" },
      { name: "Creative Thinking", level: "applied" },
      { name: "Teamwork", level: "applied", evidence: { label: "Hackathons & Clubs", href: "#achievements" } },
      { name: "Time Management", level: "applied" },
    ],
  },
];
