import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { barbers } from "@/lib/barbers";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...barbers.map((b) => ({ url: `${site.url}/barbers/${b.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
