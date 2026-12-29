
import type { MetadataRoute } from "next";

const baseUrl = "https://tgpi-sonatoni.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = [
    {
      path: "",
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      path: "/about",
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      path: "/saraswati-puja",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/donation",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
