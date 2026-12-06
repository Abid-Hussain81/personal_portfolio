import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { serviceLandings } from "@/data/service-landings";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profile.siteUrl;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/api-integration",
    ...serviceLandings.map(service => `/services/${service.slug}`),
    "/projects",
    "/skills",
    "/resume",
    ...(blogPosts.length ? ["/blog"] : []),
    "/contact",
  ].map((route) => ({
    url: new URL(route || "/", baseUrl).href,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, baseUrl).href,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
