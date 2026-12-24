export interface ResearchEntry {
  id: string;
  title: string;
  area: string;
  status: string;
  summary: string;
  visible: boolean;
}

export const currentlyExploring: string[] = [
  "Financial Technology",
  "Artificial Intelligence",
  "Financial Fraud Detection",
  "Business Automation",
  "Software Development",
  "Entrepreneurship",
  "Financial Markets",
];

// Future research entries — keep `visible: false` until verified findings exist
export const researchEntries: ResearchEntry[] = [
  {
    id: "res-cognisense",
    title: "CogniSense",
    area: "Artificial Intelligence",
    status: "Planned",
    summary: "",
    visible: false,
  },
];
