// Re-export central portfolio configuration from modular data files.
export { personalInfo, socialLinks, navLinks, professionalStats } from "./personal";
export { softwareProjects, videoProjects } from "./projects";
export type { SoftwareProject, VideoProject, CaseStudy } from "./projects";
export { experiences } from "./experience";
export { skillCategories, skillLevelMeta } from "./skills";
export { educationItems } from "./education";
export { achievements } from "./achievements";
export { certifications } from "./certifications";
export { currentlyExploring, researchEntries } from "./research";
