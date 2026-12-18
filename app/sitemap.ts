import type { MetadataRoute } from "next";
import AppConfig from "./config/app";
import { getAllIdioms } from "./lib/idioms";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: AppConfig.url, changeFrequency: "weekly", priority: 1 },
    ...getAllIdioms().map((i) => ({
      url: `${AppConfig.url}/idioms/${i.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
