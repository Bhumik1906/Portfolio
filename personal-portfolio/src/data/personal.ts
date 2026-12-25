export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const personalInfo = {
  fullName: "Bhumik Shah",
  firstName: "BHUMIK",
  lastName: "SHAH",
  location: "Vadodara, India",
  locationFull: "Vadodara, Gujarat, India",
  editionMark: "Vadodara · Ed. 01",
  university: "Pandit Deendayal Energy University",
  universityShort: "PDEU",
  cohortLabel: "PDEU ’28",
  degree: "Bachelor of Technology in Computer Science and Business Systems",
  degreeShort: "Computer Science & Business Systems",
  academicDuration: "2024–2028",
  email: "bhumik1906@gmail.com",
  portfolioUrl: "https://bhumikshah.vercel.app/",
  editingDeskUrl: "https://bhumik1906.vercel.app/",
  videoPortfolioUrl: "https://bhumik1906.vercel.app/",
  githubUrl: "https://github.com/Bhumik1906",
  linkedinUrl: "https://www.linkedin.com/in/bhumik1906/",
  resumeUrl: "/resume/Bhumik-Shah-Resume.pdf",
  heroLine: "I build software, automate repetitive work and edit videos.",
  aboutParagraphs: [
    "I’m Bhumik Shah, an undergraduate studying Computer Science and Business Systems at Pandit Deendayal Energy University. I like figuring out how systems actually behave — whether that is whole-paisa rounding inside Nomi, event handling inside TrashDash, or repetitive steps in a business workflow during my RPA training at Tecnoprism.",
    "Alongside coursework, I’ve delivered video editing and design work for 50+ freelance creator and brand clients. Managing briefs, revisions, and deadlines directly has shaped how I build software today: keep the interface clear, ship what is genuinely needed, and sweat the small details.",
  ],
  learningNote:
    "Currently focusing on Data Structures & Algorithms, Python, and backend fundamentals.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", handle: "@Bhumik1906", url: personalInfo.githubUrl },
  { label: "LinkedIn", handle: "bhumik1906", url: personalInfo.linkedinUrl },
];

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
