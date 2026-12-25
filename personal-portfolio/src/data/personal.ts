export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type DisciplineId = "engineering" | "finance" | "business" | "creativity";

export interface DisciplineMode {
  id: DisciplineId;
  label: string;
  tagline: string;
  detail: string;
}

export const disciplines: DisciplineMode[] = [
  {
    id: "engineering",
    label: "Engineering",
    tagline: "Structured systems & clean code",
    detail: "Web applications, browser games, and TypeScript logic built with attention to edge cases.",
  },
  {
    id: "finance",
    label: "Finance",
    tagline: "Precision & clear arithmetic",
    detail: "Expense splitting in integer minor units, financial literacy tools, and market curiosity.",
  },
  {
    id: "business",
    label: "Business",
    tagline: "Workflows & practical outcomes",
    detail: "RPA automation training with Automation Anywhere and business systems coursework at PDEU.",
  },
  {
    id: "creativity",
    label: "Creativity",
    tagline: "Visual clarity & storytelling",
    detail: "Experience delivering motion and design work for 50+ freelance clients on a separate studio site.",
  },
];

export const personalInfo = {
  fullName: "Bhumik Shah",
  shortName: "BS",
  location: "Vadodara, India",
  locationFull: "Vadodara, Gujarat, India",
  university: "Pandit Deendayal Energy University",
  universityShort: "PDEU",
  cohortLabel: "B.Tech CSBS ’28",
  degree: "B.Tech in Computer Science and Business Systems",
  academicDuration: "2024–2028",
  email: "bhumik1906@gmail.com",
  portfolioUrl: "https://bhumikshah.vercel.app/",
  videoPortfolioUrl: "https://bhumik1906.vercel.app/",
  githubUrl: "https://github.com/Bhumik1906",
  linkedinUrl: "https://www.linkedin.com/in/bhumik1906/",
  resumeUrl: "/resume/Bhumik-Shah-Resume.pdf",
  heroHeadline: "Building at the intersection of technology, finance and business.",
  heroSupporting:
    "I’m a Computer Science and Business Systems student at PDEU. I build finance tools, browser applications, and workflow automations — grounded in practical problems and clear design.",
  aboutParagraphs: [
    "I’m Bhumik Shah, studying Computer Science and Business Systems at Pandit Deendayal Energy University in Gujarat. I enjoy understanding how systems work — from the arithmetic behind a shared bill to the steps inside a business workflow.",
    "Outside the classroom, I’ve delivered editing and design projects for 50+ freelance clients. That experience taught me to communicate clearly, manage scope, and take responsibility for shipping reliable work. Off-screen, I follow cricket.",
  ],
  learningNote:
    "Currently strengthening Data Structures & Algorithms, Python, and backend fundamentals.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", handle: "@Bhumik1906", url: personalInfo.githubUrl },
  { label: "LinkedIn", handle: "bhumik1906", url: personalInfo.linkedinUrl },
];

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Playground", href: "/playground" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
