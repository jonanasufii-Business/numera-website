import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { sitemapPages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return sitemapPages.map((p) => ({
    url: `${siteConfig.siteUrl}${p.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
