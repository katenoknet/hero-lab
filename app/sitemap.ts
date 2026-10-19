import type { MetadataRoute } from "next";

const siteUrl = "https://www.herolab.studio";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/kids", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/private", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/practice", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/audio-practice", priority: 0.82, changeFrequency: "monthly" as const },
  { path: "/pricing", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/hero-card", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/herokriss", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.35, changeFrequency: "yearly" as const },
  { path: "/offer", priority: 0.35, changeFrequency: "yearly" as const }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
