export type ProjectCategory = "development" | "automation" | "research";

export interface CaseStudy {
  overview: string;
  problemStatement?: string;
  targetAudience?: string;
  contribution?: string;
  developmentApproach?: string;
  keyFeatures?: string[];
  technicalChallenges?: string[];
  solutionsImplemented?: string[];
  keyLearnings?: string[];
  futureImprovements?: string[];
}

export interface SoftwareProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterCategory: ProjectCategory;
  status: string;
  year: string;
  accent: string;
  description: string;
  url?: string;
  githubUrl?: string;
  previewImage?: string;
  previewType: "nomi-ui" | "image";
  technologies: string[];
  featured: boolean;
  visible: boolean;
  caseStudy?: CaseStudy;
}

export interface VideoProject {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  year: string;
  tools: string[];
  featured: boolean;
  visible: boolean;
}

export const softwareProjects: SoftwareProject[] = [
  {
    id: "w1",
    slug: "nomi",
    title: "Nomi",
    category: "Personal Finance & Expense Tracking",
    filterCategory: "development",
    status: "Live Web App",
    year: "2026",
    accent: "#10b981",
    description:
      "Nomi is a minimalist expense tracker and bill splitter designed to simplify everyday expense tracking, group balance management and financial awareness through a calm, intuitive interface.",
    url: "https://nomi-finance.vercel.app/",
    githubUrl: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    previewType: "nomi-ui",
    technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "Vercel"],
    featured: true,
    visible: true,
    caseStudy: {
      overview:
        "Nomi is a minimalist group expense tracker and debt simplifier built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Supabase.",
      problemStatement:
        "Splitting shared bills and tracking recurring personal expenses often feels cluttered or error-prone with floating-point rounding mismatches.",
      targetAudience:
        "Individuals, students, and small groups looking for a calm, distraction-free way to log expenses, split bills, and understand balances.",
      contribution:
        "Designed and built the web application interface, split calculation logic, responsive layouts, and deployment pipeline.",
      developmentApproach:
        "Structured with the Next.js App Router and TypeScript for type safety, backed by Supabase for persistence and styled with Tailwind CSS and Framer Motion.",
      keyFeatures: [
        "Flexible split modes: equal splits, exact amounts, percentages, or custom shares.",
        "Penny-perfect financial math calculated in integer minor units (paise/cents) to avoid floating-point rounding errors.",
        "Minimalist, calm-tech interface inspired by modern Japanese minimalism.",
        "Responsive layout designed for both desktop and mobile viewports.",
      ],
      technicalChallenges: [
        "Ensuring exact balance reconciliation across multi-way splits without rounding drift.",
      ],
      solutionsImplemented: [
        "Represented all monetary values in integer minor units (paise/cents) throughout the calculation layer.",
      ],
      keyLearnings: [
        "Handling financial arithmetic reliably in JavaScript/TypeScript.",
        "Balancing motion feedback with readability in utility-first interfaces.",
      ],
      futureImprovements: [
        "Public onboarding and expanded analytics views.",
        "Ensure Vercel deployment protection is disabled so portfolio visitors can open the live app directly.",
      ],
    },
  },
  {
    id: "w2",
    slug: "trashdash",
    title: "TrashDash",
    category: "Educational Web Application / Interactive Game",
    filterCategory: "development",
    status: "Live Web App",
    year: "2026",
    accent: "#38bdf8",
    description:
      "TrashDash is an interactive web-based waste segregation game designed to promote environmental awareness through gamified learning. Players practise sorting everyday waste into appropriate bins through arcade gameplay and quizzes.",
    url: "https://trashdash-red.vercel.app/",
    githubUrl: "https://github.com/Bhumik1906/Hackathons",
    previewImage: "/projects/trashdash-preview.png",
    previewType: "image",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    featured: true,
    visible: true,
    caseStudy: {
      overview:
        "TrashDash turns everyday waste segregation into an interactive arcade sorting game built with pure HTML, CSS, and JavaScript. Developed during the Bolt AI Hackathon using AI-assisted development tools.",
      problemStatement:
        "People often struggle to distinguish between recyclable, organic, hazardous, and general waste in daily life. Passive guides rarely build lasting habits.",
      targetAudience:
        "Students and everyday web users interested in learning proper waste segregation through quick, interactive play.",
      contribution:
        "Built the interactive web application, waste sorting mechanics, quiz-based learning flow, and responsive UI during the hackathon.",
      developmentApproach:
        "Kept the stack lightweight and dependency-free using semantic HTML, modular CSS, and vanilla JavaScript deployed on Vercel.",
      keyFeatures: [
        "4 distinct waste bins with 16 everyday item types.",
        "Interactive drag-and-drop, tap-to-sort, and keyboard controls.",
        "Combo scoring system paired with eco-facts during gameplay.",
        "20+ quiz questions reinforcing recycling awareness.",
        "Responsive layout playable on desktop and mobile browsers.",
      ],
      keyLearnings: [
        "Designing intuitive multi-input interactions (drag, tap, and keyboard) in vanilla JavaScript.",
        "Scoping and shipping a polished, playable educational product under hackathon time constraints.",
      ],
      futureImprovements: [
        "Additional waste categories and regional disposal guidelines.",
        "Expanded accessibility refinements and keyboard-only quiz navigation.",
      ],
    },
  },
  // Hidden future projects — enable `visible: true` once publishable assets & links exist
  {
    id: "future-stockbridge",
    slug: "stockbridge",
    title: "StockBridge",
    category: "Financial Technology",
    filterCategory: "development",
    status: "In Development",
    year: "2026",
    accent: "#6c63ff",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
    visible: false,
  },
  {
    id: "future-fintwin",
    slug: "fintwin-loanlens",
    title: "FinTwin / LoanLens",
    category: "Financial Technology",
    filterCategory: "development",
    status: "Planned",
    year: "2026",
    accent: "#6c63ff",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
    visible: false,
  },
  {
    id: "future-cognisense",
    slug: "cognisense",
    title: "CogniSense",
    category: "Research & Development",
    filterCategory: "research",
    status: "Planned",
    year: "2026",
    accent: "#6c63ff",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
    visible: false,
  },
];

export const videoProjects: VideoProject[] = [
  {
    id: "v1",
    title: "Business Startup Reel",
    category: "Brand & Motion Graphics",
    tag: "STARTUP // REEL",
    description:
      "Startup concept reel (Pahini) documenting a bold 30-day challenge — calling customers until reaching 1,000 rejections. Crafted with kinetic typography, clean motion graphics, and smooth narrative pacing.",
    videoUrl: "/videos/business-startup-reel.mp4",
    thumbnail: "",
    duration: "0:36",
    year: "2026",
    tools: ["Premiere Pro", "After Effects", "Typography", "Motion Graphics"],
    featured: true,
    visible: true,
  },
  {
    id: "v2",
    title: "ZOUK Collaboration Reel",
    category: "Brand Collaboration",
    tag: "BRAND // COLLAB",
    description:
      "Aesthetic brand collaboration reel created for ZOUK, the renowned handbag label. Blended refined visual styling, subtle motion graphics, and crisp pacing with timely delivery.",
    videoUrl: "/videos/zouk-reel.mp4",
    thumbnail: "",
    duration: "0:53",
    year: "2026",
    tools: ["Premiere Pro", "After Effects", "Motion Graphics", "Color Grading"],
    featured: true,
    visible: true,
  },
  {
    id: "v3",
    title: "Channel Opener",
    category: "Motion Design / Opener",
    tag: "MOTION // OPENER",
    description:
      "Sleek channel opener featuring bold branding, 3D motion elements, and tight synchronization to an energetic soundtrack.",
    videoUrl: "/videos/gaming-intro.mp4",
    thumbnail: "",
    duration: "0:13",
    year: "2025",
    tools: ["After Effects", "Logo Animation", "Sound Design", "3D Motion"],
    featured: true,
    visible: true,
  },
  {
    id: "v4",
    title: "Cinematic VFX Edit",
    category: "Cinematic & VFX",
    tag: "CINEMATIC // VFX",
    description:
      "High-octane Doctor Strange fandom edit featuring seamless visual effects, dynamic speed ramping, 3D effects, and custom color grading.",
    videoUrl: "/videos/dr-strange.mp4",
    thumbnail: "",
    duration: "0:23",
    year: "2025",
    tools: ["Premiere Pro", "After Effects", "VFX", "Sound Design"],
    featured: false,
    visible: true,
  },
  {
    id: "v5",
    title: "Graphics & Visual Reel",
    category: "Motion Graphics",
    tag: "GRAPHICS // REEL",
    description:
      "Creative visual showcase combining abstract 2D/3D graphic design, fluid transitions, and modern vector animations.",
    videoUrl: "/videos/graphics-video.mp4",
    thumbnail: "",
    duration: "0:45",
    year: "2025",
    tools: ["After Effects", "Visual FX", "Motion Graphics", "Graphic Design"],
    featured: false,
    visible: true,
  },
];
