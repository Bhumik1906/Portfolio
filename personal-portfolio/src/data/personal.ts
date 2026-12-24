export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  pad?: number;
  label: string;
  sublabel?: string;
}

export const personalInfo = {
  fullName: "Bhumik Shah",
  displayName: "Bhumik Shah",
  shortName: "BHUMIK",
  identityLine: "TECHNOLOGY · BUSINESS · FINANCE",
  heroHeadlineLine1: "I build software, explore financial technology",
  heroHeadlineLine2: "and understand how businesses work.",
  location: "Vadodara, Gujarat, India",
  university: "Pandit Deendayal Energy University",
  universityShort: "PDEU",
  degree: "Bachelor of Technology",
  branch: "Computer Science and Business Systems",
  academicDuration: "2024–2028",
  email: "bhumik1906@gmail.com",
  portfolioUrl: "https://bhumikshah.vercel.app/",
  videoPortfolioUrl: "https://bhumik1906.vercel.app/",
  githubUrl: "https://github.com/Bhumik1906",
  linkedinUrl: "https://www.linkedin.com/in/bhumik1906/",
  instagramUrl: "https://instagram.com/bhumik1906",
  resumeUrl: "/resume/Bhumik-Shah-Resume.pdf",
  heroDescription:
    "I'm a Computer Science and Business Systems undergraduate at PDEU, interested in building useful software and exploring how technology improves financial and business processes.",
  aboutParagraphs: [
    "I'm Bhumik, a Computer Science and Business Systems student from Gujarat.",
    "I spend a considerable amount of time thinking about how things work — whether that's the logic behind a software application, the economics of a business, or the way financial decisions shape everyday life.",
    "Alongside engineering, I've worked with over 50 freelance clients. That experience taught me how to communicate ideas clearly, understand requirements, and take responsibility for delivering something people actually need.",
    "I enjoy building things that help me understand practical problems better, and I'm gradually exploring financial technology, automation, and entrepreneurship. Off-screen, you'll usually find me following cricket.",
  ],
  contactHeading: "Let's talk.",
  contactDescription:
    "I'm interested in software development, financial technology, automation, and opportunities to build something useful.",
};

export const professionalStats: StatItem[] = [
  { value: 50, suffix: "+", label: "Freelance Clients", sublabel: "Independent delivery" },
  { value: 2, suffix: "", pad: 2, label: "Internships", sublabel: "RPA & Social Service" },
  { value: 3, suffix: "+", pad: 2, label: "Hackathons", sublabel: "Participated" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", handle: "@Bhumik1906", url: personalInfo.githubUrl },
  { label: "LinkedIn", handle: "bhumik1906", url: personalInfo.linkedinUrl },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
