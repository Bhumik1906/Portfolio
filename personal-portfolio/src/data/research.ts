export interface CurrentlyGroup {
  label: "Building" | "Learning" | "Exploring";
  items: string[];
}

export const currentlyLastUpdated = "December 2026";

export const currentlyGroups: CurrentlyGroup[] = [
  {
    label: "Building",
    items: [
      "Software projects focused on practical everyday problems",
      "Personal finance & web utility interfaces",
    ],
  },
  {
    label: "Learning",
    items: [
      "Data Structures & Algorithms",
      "Python & Java fundamentals",
      "Backend architecture & REST APIs",
    ],
  },
  {
    label: "Exploring",
    items: [
      "Financial Technology",
      "Financial Fraud Detection",
      "Business Automation",
      "Financial Markets",
      "Entrepreneurship",
    ],
  },
];
