import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";
import { getProductionSitemapSlugs } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectEntries: MetadataRoute.Sitemap = getProductionSitemapSlugs().map(
    (slug) => ({
      url: `${personalInfo.portfolioUrl}projects/${slug}`,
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
