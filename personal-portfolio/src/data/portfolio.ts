// Compatibility re-exports for centralized portfolio data.
export { personalInfo, socialLinks, navLinks, professionalStats } from "./personal";
export { softwareProjects, getPublishedProjects, getProjectBySlug } from "./projects";
export type { SoftwareProject, CaseStudy, ProjectStatus } from "./projects";
export { experiences } from "./experience";
export { skillCategories, skillTierMeta } from "./skills";
export { educationItems } from "./education";
export { achievements } from "./achievements";
export { certifications } from "./certifications";
export { currentlyGroups, currentlyLastUpdated } from "./research";
