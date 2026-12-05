import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CITY_PAGES } from "@/lib/cities";
import { GUIDES } from "@/lib/guides";
import { TOPICS } from "@/lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE_URL}${p}`;
  const now = new Date();
  return [
    { url: u("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    ...TOPICS.map((t) => ({ url: u(`/${t.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: u("/jain-dating"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...CITY_PAGES.map((c) => ({
      url: u(`/jain-dating/${c.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: c.country === "India" ? 0.8 : 0.6,
    })),
    { url: u("/guides"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...GUIDES.map((g) => ({ url: u(`/guides/${g.slug}`), lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: u("/privacy"), lastModified: new Date("2026-12-04"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
