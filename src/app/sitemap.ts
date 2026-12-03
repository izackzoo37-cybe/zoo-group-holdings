import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { activeBusinesses } from "@/content/businesses";
import { publishedArticles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/businesses", "/investment", "/impact", "/leadership", "/insights", "/careers", "/partnerships", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...activeBusinesses().map((b) => ({ url: `${site.url}/businesses/${b.slug}`, priority: 0.6 })),
    ...publishedArticles().map((a) => ({ url: `${site.url}/insights/${a.slug}`, lastModified: a.date, priority: 0.5 })),
  ];
}
