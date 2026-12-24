export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  type: string;
  location: string;
  duration: string; // Editable field — leave empty or update when exact dates are confirmed
  status?: string;
  description: string;
  contributions: string[];
  tools: string[];
  track: "tech" | "creative" | "leadership" | "service";
}

export const experiences: ExperienceItem[] = [
  {
    id: "exp-tecnoprism",
    role: "RPA Trainee",
    organisation: "Tecnoprism Pvt. Ltd.",
    type: "Internship",
    location: "Vadodara, Gujarat, India",
    duration: "June 2026",
    description:
      "Completed a Robotic Process Automation internship under the guidance of the Technology Services Team at Tecnoprism, gaining practical experience in developing automation workflows using Automation Anywhere.",
    contributions: [
      "Robotic Process Automation training and hands-on workflow automation.",
      "Bot development and practical business process automation assignments.",
      "Analysis of repetitive operational processes for automation opportunities.",
    ],
    tools: ["Automation Anywhere", "RPA", "Workflow Automation"],
    track: "tech",
  },
  {
    id: "exp-gfg",
    role: "Head of Graphic Design",
    organisation: "GeeksforGeeks Student Chapter, PDEU",
    type: "Student Leadership",
    location: "Gandhinagar, Gujarat, India",
    duration: "Current",
    status: "Active",
    description:
      "Responsible for designing promotional assets and supporting visual communication across technical events and student chapter initiatives.",
    contributions: [
      "Designed digital promotional materials and event posters for chapter initiatives.",
      "Collaborated with fellow department heads across event teams.",
      'Contributed to the technical session titled "Build with AI, Deploy with Confidence".',
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    track: "leadership",
  },
  {
    id: "exp-freelance",
    role: "Freelance Video Editor & Graphic Designer",
    organisation: "Self-employed",
    type: "Freelance",
    location: "Vadodara, Gujarat, India",
    duration: "Ongoing",
    description:
      "Worked with 50+ clients, including YouTube and Instagram content creators, delivering long-form and short-form video content, motion graphics and digital creative services.",
    contributions: [
      "Video editing, motion graphics, and kinetic typography for YouTube and Instagram.",
      "Long-form and short-form content production tailored to creator audiences.",
      "Digital creative design, CV and resume design, and client coordination.",
      "Independent management of feedback, revisions, and timely delivery.",
    ],
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop"],
    track: "creative",
  },
  {
    id: "exp-vga",
    role: "Video Editor",
    organisation: "Video Graphics Association (VGA), PDEU",
    type: "University Club",
    location: "Gandhinagar, Gujarat, India",
    duration: "June 2025 – December 2025 (6 mos)",
    description:
      "Contributed to the visual communication and event coverage of university initiatives through promotional content, video editing and collaborative creative production.",
    contributions: [
      "Designed promotional posters for Tesseract and supported digital/on-campus publicity.",
      "Participated in event coverage and contributed to event highlight reels.",
      "Collaborated with fellow creative team members on production timelines.",
    ],
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop"],
    track: "creative",
  },
  {
    id: "exp-arpan",
    role: "Civic & Social Service Intern",
    organisation: "Arpan Charitable Trust",
    type: "Internship",
    location: "Vadodara, Gujarat, India",
    duration: "June 2025",
    description:
      "Completed a Civic and Social Service Internship supporting community welfare and inclusive development initiatives for individuals with intellectual and developmental disabilities.",
    contributions: [],
    tools: ["Community Welfare", "Inclusive Support"],
    track: "service",
  },
];
