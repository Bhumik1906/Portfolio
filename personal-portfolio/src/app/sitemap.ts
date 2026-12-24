import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = getPublishedProjects().map(
    (p) => ({
      url: `${personalInfo.portfolioUrl}projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: personalInfo.portfolioUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries,
  ];
}
