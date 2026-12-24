import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${personalInfo.portfolioUrl}sitemap.xml`,
  };
}
