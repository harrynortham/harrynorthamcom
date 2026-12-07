import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/lib/blog";

const DOMAIN = "https://www.harrynortham.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPostUrls: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${DOMAIN}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const staticUrls: MetadataRoute.Sitemap = [
    { url: DOMAIN, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${DOMAIN}/projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${DOMAIN}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${DOMAIN}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
  ];

  const tagUrls: MetadataRoute.Sitemap = getAllTags().map((t) => ({
    url: `${DOMAIN}/blog/tag/${t.slug}`,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [...staticUrls, ...blogPostUrls, ...tagUrls];
}
