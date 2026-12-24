export type ProjectStatus = "draft" | "in_development" | "published" | "archived";

export interface CaseStudy {
  overview: string;
  problemStatement?: string;
  targetAudience?: string;
  contribution?: string;
  developmentApproach?: string;
  architecture?: string[];
  keyFeatures?: string[];
  technicalChallenges?: string[];
  solutionsImplemented?: string[];
  outcomes?: string[];
  keyLearnings?: string[];
  futureImprovements?: string[];
}

export interface SoftwareProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  statusLabel: string;
  publishStatus: ProjectStatus;
  displayOrder: number;
  startDate?: string;
  completionDate?: string;
  year: string;
  accent: string;
  description: string;
  interactionType?: "nomi-split" | "trashdash-bin";
  url?: string;
  githubUrl?: string;
  previewImage?: string;
  previewType: "nomi-ui" | "image";
  technologies: string[];
  featured: boolean;
  caseStudy?: CaseStudy;
}

export const softwareProjects: SoftwareProject[] = [
  {
    id: "w1",
    slug: "nomi",
    title: "Nomi",
    category: "Personal Finance & Expense Management",
    statusLabel: "Live Web App",
    publishStatus: "published",
    displayOrder: 1,
    year: "2026",
    accent: "#0F5C4D",
    description:
      "A minimalist expense tracker and group bill splitter designed to simplify shared expenses, balance reconciliation, and financial awareness through a calm, intuitive interface.",
    interactionType: "nomi-split",
    url: "https://nomi-finance.vercel.app/",
    githubUrl: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    previewType: "nomi-ui",
    technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion", "Vercel"],
    featured: true,
    caseStudy: {
      overview:
        "Nomi is a minimalist group expense tracker and debt simplifier built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Supabase.",
      problemStatement:
        "Splitting shared bills and tracking recurring expenses often feels cluttered or error-prone, especially when floating-point arithmetic introduces 1-paisa rounding drift across participants.",
      targetAudience:
        "Individuals, students, and small groups looking for a calm, distraction-free way to log expenses, split bills, and understand balances.",
      contribution:
        "Designed and built the web application interface, split calculation layer, responsive layouts, and Vercel deployment setup.",
      developmentApproach:
        "Structured with Next.js App Router and TypeScript for end-to-end type safety, Supabase for backend persistence, Tailwind CSS for styling, and Framer Motion for subtle state feedback.",
      architecture: [
        "Client UI: Next.js App Router + React 19 + Tailwind CSS",
        "Calculation Layer: Integer minor units (paise/cents) in TypeScript",
        "Persistence & Backend: Supabase",
        "Deployment: Vercel",
      ],
      keyFeatures: [
        "Flexible split modes: equal splits, exact amounts, percentages, or custom shares.",
        "Penny-perfect financial math calculated in integer minor units (paise/cents).",
        "Minimalist, calm-tech interface inspired by modern Japanese minimalism.",
        "Responsive layout designed for both desktop and mobile viewports.",
      ],
      technicalChallenges: [
        "Ensuring exact balance reconciliation across multi-way splits without floating-point rounding drift.",
      ],
      solutionsImplemented: [
        "Represented all monetary values as integer minor units (paise/cents) and allocated remainder units deterministically.",
      ],
      keyLearnings: [
        "Handling financial arithmetic reliably in JavaScript and TypeScript.",
        "Balancing subtle motion feedback with readability in utility-first interfaces.",
      ],
      futureImprovements: [
        "Public onboarding and expanded analytics views.",
        "Disable Vercel deployment protection so portfolio visitors can access the live app directly without logging in.",
      ],
    },
  },
  {
    id: "w2",
    slug: "trashdash",
    title: "TrashDash",
    category: "Interactive Educational Web Application",
    statusLabel: "Live Web App",
    publishStatus: "published",
    displayOrder: 2,
    year: "2026",
    accent: "#1D4ED8",
    description:
      "An interactive browser-based game teaching everyday waste segregation through arcade sorting gameplay, eco-facts, and quizzes — featuring 4 waste bins, 16 item types, and 20+ quiz questions.",
    interactionType: "trashdash-bin",
    url: "https://trashdash-red.vercel.app/",
    githubUrl: "https://github.com/Bhumik1906/Hackathons",
    previewImage: "/projects/trashdash-preview.png",
    previewType: "image",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    featured: true,
    caseStudy: {
      overview:
        "TrashDash turns everyday waste segregation into an interactive arcade sorting game built with pure HTML, CSS, and JavaScript. Developed during the Bolt AI Hackathon using AI-assisted development tools (the running app itself does not rely on an AI model).",
      problemStatement:
        "Many people remain unsure whether everyday items belong in plastic, paper, organic, or e-waste bins. Passive text guides rarely build recall.",
      targetAudience:
        "Students and everyday web users learning proper waste segregation through quick, playable challenges.",
      contribution:
        "Built the interactive sorting mechanics, 4-category bin system, quiz flow, and responsive web interface during the hackathon.",
      developmentApproach:
        "Kept the runtime lightweight and dependency-free using semantic HTML, modular CSS, and vanilla JavaScript deployed on Vercel.",
      architecture: [
        "Markup & Styles: Semantic HTML5 + Responsive CSS3",
        "Game Loop & State: Vanilla JavaScript",
        "Data: 4 waste categories, 16 item types, 20+ quiz questions",
        "Hosting: Vercel static deployment",
      ],
      keyFeatures: [
        "4 waste bins: Plastic, Paper, Organic, and E-Waste.",
        "16 everyday item types with drag-and-drop, tap-to-sort, and keyboard controls.",
        "Combo scoring system paired with practical eco-facts.",
        "20+ quiz questions reinforcing recycling awareness.",
        "Responsive layout playable across desktop and mobile browsers.",
      ],
      keyLearnings: [
        "Designing intuitive multi-input interactions (drag, tap, and keyboard) in vanilla JavaScript.",
        "Scoping and shipping a playable educational application under hackathon time constraints.",
      ],
      futureImprovements: [
        "Additional waste categories and regional disposal guidelines.",
        "Expanded accessibility refinements for keyboard-only quiz navigation.",
      ],
    },
  },
  // Unpublished / Draft entries — hidden from all public routes, sitemap, and command palette
  {
    id: "future-stockbridge",
    slug: "stockbridge",
    title: "StockBridge",
    category: "Financial Technology",
    statusLabel: "In Development",
    publishStatus: "draft",
    displayOrder: 10,
    year: "2026",
    accent: "#0F5C4D",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
  },
  {
    id: "future-fintwin",
    slug: "fintwin-loanlens",
    title: "FinTwin / LoanLens",
    category: "Financial Technology",
    statusLabel: "Planned",
    publishStatus: "draft",
    displayOrder: 11,
    year: "2026",
    accent: "#0F5C4D",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
  },
  {
    id: "future-cognisense",
    slug: "cognisense",
    title: "CogniSense",
    category: "Research & Development",
    statusLabel: "Planned",
    publishStatus: "draft",
    displayOrder: 12,
    year: "2026",
    accent: "#0F5C4D",
    description: "",
    previewType: "nomi-ui",
    technologies: [],
    featured: false,
  },
];

export function getPublishedProjects(): SoftwareProject[] {
  return softwareProjects
    .filter((p) => p.publishStatus === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): SoftwareProject | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}
