export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  qualification: string;
  detail: string;
  duration: string;
  score?: string;
  coursework?: string[];
  primary: boolean;
}

export const educationItems: EducationItem[] = [
  {
    id: "edu-pdeu",
    institution: "Pandit Deendayal Energy University",
    location: "Gandhinagar, Gujarat, India",
    qualification: "Bachelor of Technology (B.Tech)",
    detail: "Computer Science and Business Systems (CSBS)",
    duration: "2024 – 2028",
    coursework: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Business Systems",
    ],
    primary: true,
  },
  {
    id: "edu-xii",
    institution: "Gujarat Public School",
    location: "Vadodara, Gujarat, India",
    qualification: "CBSE — Class XII",
    detail: "Senior Secondary Education",
    duration: "",
    score: "88%",
    primary: false,
  },
  {
    id: "edu-x",
    institution: "Navrachana International School Vadodara",
    location: "Vadodara, Gujarat, India",
    qualification: "CBSE — Class X",
    detail: "Secondary Education",
    duration: "",
    score: "87%",
    primary: false,
  },
];
