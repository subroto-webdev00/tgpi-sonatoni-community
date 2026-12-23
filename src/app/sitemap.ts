import type { MetadataRoute } from "next";

const baseUrl = "https://tgpi-sonatoni.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/donation`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/saraswati-puja`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
