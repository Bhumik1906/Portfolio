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
    "With a passion for video editing and motion graphics, I create work that moves — literally and emotionally. Whether it's a cinematic VFX edit, eSports broadcast intro, or gaming highlights, I focus on craft, detail, and the feeling of the final experience.",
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
    title: "Dr. Strange VFX Edit",
    category: "Cinematic & VFX",
    description:
      "High-octane Doctor Strange fandom edit featuring seamless visual effects, dynamic speed ramping, 3D Effects and custom color grading.",
    videoUrl: "/videos/dr-strange.mp4",
    thumbnail: "",
    duration: "0:25",
    year: "2025",
    tools: ["Premiere Pro", "After Effects", "VFX", "Sound Design"],
  },
  {
    id: "v2",
    title: "Esports Tournament Intro",
    category: "Motion / Broadcast Intro",
    description:
      "High-energy eSports broadcast intro featuring kinetic typography, glitch effects, and intense audio synchronization.",
    videoUrl: "/videos/esports-intro.mp4",
    thumbnail: "",
    duration: "0:30",
    year: "2025",
    tools: ["After Effects", "Kinetic Type", "Sound Design", "Motion Graphics"],
  },
  {
    id: "v3",
    title: "Funny Gaming Highlights",
    category: "Gaming Content Edit",
    description:
      "Fast-paced gaming edit filled with comedic timing, dynamic zoom cuts, meme edits, and engaging sound FX.",
    videoUrl: "/videos/funny-gaming-video.mp4",
    thumbnail: "",
    duration: "1:45",
    year: "2025",
    tools: ["Premiere Pro", "Meme Edits", "Pacing & Rhythm", "Sound FX"],
  },
  {
    id: "v4",
    title: "Gaming Channel Opener",
    category: "Motion Design / Opener",
    description:
      "Sleek gaming opener with bold neon branding, 3D elements, and smooth sync to energetic audio tracks.",
    videoUrl: "/videos/gaming-intro.mp4",
    thumbnail: "",
    duration: "0:20",
    year: "2025",
    tools: ["After Effects", "Logo Animation", "Sound Design", "3D Motion"],
  },
  {
    id: "v5",
    title: "Graphics & Visual Reel",
    category: "Motion Graphics",
    description:
      "Creative visual showcase combining abstract 2D/3D graphic design, fluid transitions, and modern vector animations.",
    videoUrl: "/videos/graphics-video.mp4",
    thumbnail: "",
    duration: "1:15",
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
    title: "Website One",
    category: "Web Development",
    description:
      "A responsive, interactive website built with modern web technologies.",
    url: "https://example.com", // ← REPLACE
    image: "/screenshots/web-1.jpg", // ← REPLACE
    technologies: ["React", "Next.js", "Tailwind CSS"],
    year: "2025",
  },
  {
    id: "w2",
    title: "Website Two",
    category: "Web Development",
    description: "Creative portfolio designed and developed from scratch.",
    url: "https://example.com", // ← REPLACE
    image: "/screenshots/web-2.jpg", // ← REPLACE
    technologies: ["HTML", "CSS", "JavaScript"],
    year: "2025",
  },
  {
    id: "w3",
    title: "Website Three",
    category: "Web Development",
    description:
      "Interactive web experience with custom animations and transitions.",
    url: "https://example.com", // ← REPLACE
    image: "/screenshots/web-3.jpg", // ← REPLACE
    technologies: ["React", "Framer Motion", "TypeScript"],
    year: "2024",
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
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];
