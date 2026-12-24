export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  organiser?: string;
  date: string;
  summary: string;
  details: string;
  linkedProjectSlug?: string;
  linkedLabel?: string;
}

export const achievements: AchievementItem[] = [
  {
    id: "ach-adobe",
    title: "Adobe University Hackathon 2026",
    badge: "Round 3 Qualifier",
    organiser: "Adobe",
    date: "2026",
    summary:
      "Advanced through the programming assessment and brand visibility case study to the Development Round.",
    details:
      "Qualified for Round 3 (Development Round), focused on building reusable AI agent skills for website auditing, AI discoverability and user engagement.",
  },
  {
    id: "ach-tictechtoe",
    title: "TIC-TECH-TOE 2024",
    badge: "Participant",
    organiser: "IEEE Student Branch, DA-IICT",
    date: "27–29 September 2024",
    summary:
      "Participated as a member of Team GeekGrinders in a three-day offline technical hackathon.",
    details:
      "Collaborated across three days of intensive problem-solving, rapid prototyping, and peer feedback at DA-IICT.",
  },
  {
    id: "ach-aiforgood",
    title: "AI for Good Hackathon",
    badge: "Concept & Prototype",
    date: "Hackathon",
    summary:
      "Developed RaktFlow, a commission-free blood donation platform concept connecting donors, hospitals, and individuals.",
    details:
      "Focused on streamlining urgent blood discovery by connecting donors, hospitals, and recipients through a transparent, commission-free model.",
  },
  {
    id: "ach-bolt",
    title: "Bolt AI Hackathon",
    badge: "Built & Deployed",
    date: "Hackathon",
    summary:
      "Developed TrashDash, a gamified waste segregation web application using HTML, CSS, and JavaScript.",
    details:
      "Turned waste sorting education into a responsive browser game featuring multiple waste bins, eco-facts, and interactive quizzes.",
    linkedProjectSlug: "trashdash",
    linkedLabel: "View TrashDash Case Study",
  },
];
