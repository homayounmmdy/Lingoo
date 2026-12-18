import type { MetadataRoute } from "next";
import AppConfig from "./config/app";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${AppConfig.url}/sitemap.xml` };
}
