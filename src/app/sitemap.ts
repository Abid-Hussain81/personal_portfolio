import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { serviceLandings } from "@/data/service-landings";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profile.siteUrl;

  // Update these dates only when the corresponding page receives a substantial
  // content, metadata, structured-data or internal-link change. Never use build time.
  // The December 25 booking-focused release and new pricing guide changed these pages.
  const lastContentUpdate: Record<string, string> = {
    "": "2026-12-25",
    "/services/hotel-website-design": "2026-12-25",
    "/services/booking-engine-integration": "2026-12-25",
    "/contact": "2026-12-25",
    "/blog": "2026-12-25",
  };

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
    ...(lastContentUpdate[route] ? { lastModified: lastContentUpdate[route] } : {}),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, baseUrl).href,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
