import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: personalInfo.portfolioUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
