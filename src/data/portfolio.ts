// ============================================================
// PORTFOLIO CONFIGURATION
// ============================================================
// Edit this file to update all portfolio content.
// No need to touch any component files.
// ============================================================

export const siteConfig = {
  name: "BHUMIK",
  tagline: "CREATIVE EDITOR & MOTION DESIGNER",
  role: "VIDEO EDITOR\n& MOTION DESIGNER",
  heroDescription:
    "I turn ideas into visual experiences through cinematic edits, motion graphics, and storytelling.",
  heroSubtext:
    "Creative editor focused on motion, visual storytelling and video production.",
  aboutHeading: "A LITTLE ABOUT ME",
  aboutStatement:
    "I build visual experiences that live between storytelling, motion and design.",
  aboutParagraph:
    "With a passion for video editing and motion graphics, I create work that moves — literally and emotionally. Whether it's a startup reel, brand collaboration, or cinematic VFX edit, I focus on craft, detail, and the feeling of the final experience.",
  email: "your@email.com", // ← REPLACE with your real email
  availability: "AVAILABLE FOR SELECT PROJECTS",
};

// ============================================================
// VIDEO PROJECTS
// ============================================================
// Replace videoUrl with your actual video file URLs (MP4/WebM)
// Replace thumbnail with poster image paths
// ============================================================

export interface VideoProject {
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration?: string;
  year?: string;
  tools?: string[];
}

export const videoProjects: VideoProject[] = [
  {
    id: "v1",
    title: "Business Startup Reel",
    category: "Brand & Motion Graphics",
    description:
      "Startup concept reel (Pahini) documenting a bold 30-day challenge — calling customers until reaching 1,000 rejections. Crafted with kinetic typography, clean motion graphics, and smooth narrative pacing.",
    videoUrl: "/videos/business-startup-reel.mp4",
    thumbnail: "",
    duration: "0:36",
    year: "2026",
    tools: ["Premiere Pro", "After Effects", "Typography", "Motion Graphics"],
  },
  {
    id: "v2",
    title: "ZOUK Collaboration Reel",
    category: "Brand Collaboration",
    description:
      "Aesthetic brand collaboration reel created for ZOUK, the renowned handbag label. Blended refined visual styling, subtle motion graphics, and crisp pacing with timely delivery.",
    videoUrl: "/videos/zouk-reel.mp4",
    thumbnail: "",
    duration: "0:53",
    year: "2026",
    tools: ["Premiere Pro", "After Effects", "Motion Graphics", "Color Grading"],
  },
  {
    id: "v3",
    title: "Channel Opener",
    category: "Motion Design / Opener",
    description:
      "Sleek channel opener featuring bold branding, 3D motion elements, and tight synchronization to an energetic soundtrack.",
    videoUrl: "/videos/gaming-intro.mp4",
    thumbnail: "",
    duration: "0:13",
    year: "2025",
    tools: ["After Effects", "Logo Animation", "Sound Design", "3D Motion"],
  },
  {
    id: "v4",
    title: "Dr. Strange VFX Edit",
    category: "Cinematic & VFX",
    description:
      "High-octane Doctor Strange fandom edit featuring seamless visual effects, dynamic speed ramping, 3D effects, and custom color grading.",
    videoUrl: "/videos/dr-strange.mp4",
    thumbnail: "",
    duration: "0:23",
    year: "2025",
    tools: ["Premiere Pro", "After Effects", "VFX", "Sound Design"],
  },
  {
    id: "v5",
    title: "Graphics & Visual Reel",
    category: "Motion Graphics",
    description:
      "Creative visual showcase combining abstract 2D/3D graphic design, fluid transitions, and modern vector animations.",
    videoUrl: "/videos/graphics-video.mp4",
    thumbnail: "",
    duration: "0:45",
    year: "2025",
    tools: ["After Effects", "Cinema 4D", "Visual FX", "Graphic Design"],
  },
];

// ============================================================
// WEBSITE PROJECTS
// ============================================================
// Replace url with actual website URLs
// Replace image with screenshot paths (place in /public)
// ============================================================

export interface WebProject {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string; // ← REPLACE: live website URL
  image: string; // ← REPLACE: website screenshot path
  technologies: string[];
  year?: string;
}

export const webProjects: WebProject[] = [
  {
    id: "w1",
    title: "Nomi — Expense Tracker",
    category: "Personal Finance Web App",
    description:
      "A clean, modern expense tracker built to help users effortlessly log daily spending, monitor budgets, and gain clear insights into their personal finances.",
    url: "https://nomi-finance.vercel.app/",
    image: "",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    year: "2026",
  },
];

// ============================================================
// SKILLS
// ============================================================
// Only include skills you actually have.
// ============================================================

export interface Skill {
  title: string;
  details: string[];
}

export const skills: Skill[] = [
  {
    title: "VIDEO EDITING",
    details: [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Motion Graphics",
      "Color Grading",
    ],
  },
  {
    title: "MOTION DESIGN",
    details: [
      "Animation",
      "Visual Effects",
      "Kinetic Typography",
      "Compositing",
    ],
  },
  {
    title: "UI / UX",
    details: [
      "Interface Design",
      "User Experience",
      "Prototyping",
      "Figma",
    ],
  },
  {
    title: "SOUND & AUDIO",
    details: [
      "Sound Design",
      "Audio Mixing",
      "Foley & Ambient",
      "Sonic Branding",
    ],
  },
];

// ============================================================
// PROCESS STEPS
// ============================================================

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    description: "Understand the idea, audience and objective.",
  },
  {
    number: "02",
    title: "DESIGN",
    description: "Turn the idea into a visual direction.",
  },
  {
    number: "03",
    title: "BUILD",
    description: "Create, edit and develop the experience.",
  },
  {
    number: "04",
    title: "REFINE",
    description: "Polish every detail until it feels right.",
  },
];

// ============================================================
// SOCIAL LINKS
// ============================================================
// Only include links you actually use. Remove the rest.
// ============================================================

export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}

export const socialLinks: SocialLink[] = [
  { label: "Instagram", url: "https://instagram.com/bhumik1906" },
  { label: "LinkedIn", url: "https://linkedin.com/in/bhumik1906" },
  { label: "GitHub", url: "https://github.com/bhumik1906" },
];

// ============================================================
// NAV LINKS
// ============================================================

export const navLinks = [
  { label: "WORK", href: "#work" },
  { label: "WEBSITES", href: "#websites" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];
