import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { homeLanguages } from "@/lib/seo";
import { sitemapPages } from "@/lib/site";

const absolute = (path: string) => `${siteConfig.siteUrl}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(homeLanguages).map(([lang, path]) => [lang, absolute(path)]));
  return sitemapPages.map((p) => ({
    url: absolute(p.path),
    lastModified: p.updated,
    ...(p.languages && { alternates: { languages } }),
  }));
}
