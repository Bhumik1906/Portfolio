import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectEntries: MetadataRoute.Sitemap = getPublishedProjects().map(
    (p) => ({
      url: `${personalInfo.portfolioUrl}projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: personalInfo.portfolioUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${personalInfo.portfolioUrl}playground`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${personalInfo.portfolioUrl}recruiter`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectEntries,
  ];
}
