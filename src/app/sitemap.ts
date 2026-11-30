import type { MetadataRoute } from "next";
import { site } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
