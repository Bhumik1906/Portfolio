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
  displayName: "BHUMIK SHAH",
  shortName: "BHUMIK",
  identityLine: "TECHNOLOGY. BUSINESS. DESIGN.",
  location: "Vadodara, Gujarat, India",
  university: "Pandit Deendayal Energy University (PDEU)",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Business Systems (CSBS)",
  academicDuration: "2024 – 2028",
  email: "bhumik1906@gmail.com",
  portfolioUrl: "https://bhumikshah.vercel.app/",
  videoPortfolioUrl: "https://bhumik1906.vercel.app/",
  githubUrl: "https://github.com/Bhumik1906",
  linkedinUrl: "https://linkedin.com/in/bhumik1906",
  instagramUrl: "https://instagram.com/bhumik1906",
  resumeUrl: "/resume/Bhumik-Shah-Resume.pdf",
  heroDescription:
    "I'm a Computer Science and Business Systems undergraduate exploring software development, financial technology and automation, with professional experience in video editing and motion design.",
  aboutParagraphs: [
    "Hi, I'm Bhumik Shah, a Computer Science and Business Systems undergraduate at Pandit Deendayal Energy University.",
    "My interests span software development, financial technology, automation and entrepreneurship. I focus on understanding how technology can solve practical business problems and improve everyday experiences.",
    "Alongside my academic journey, I've worked with over 50 freelance clients, creating video content, motion graphics and digital experiences. I've also gained industry exposure through an internship in Robotic Process Automation.",
    "My multidisciplinary background shapes how I approach problems — combining technical reasoning, business understanding and visual communication.",
  ],
  contactHeading: "LET'S WORK TOGETHER.",
  contactDescription:
    "Interested in discussing software development, automation, creative projects, internships or potential collaborations? I'd be happy to connect.",
  contactTopics: [
    "Internship Opportunities",
    "Software Development",
    "Creative Projects",
    "Collaboration",
    "General Enquiry",
  ],
};

export const professionalStats: StatItem[] = [
  { value: 50, suffix: "+", label: "Freelance Clients", sublabel: "Creators & Brands" },
  { value: 2, suffix: "", pad: 2, label: "Internships", sublabel: "RPA & Social Service" },
  { value: 3, suffix: "+", pad: 2, label: "Hackathons", sublabel: "Participated" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", handle: "@Bhumik1906", url: personalInfo.githubUrl },
  { label: "LinkedIn", handle: "@bhumik1906", url: personalInfo.linkedinUrl },
  { label: "Instagram", handle: "@bhumik1906", url: personalInfo.instagramUrl },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
