import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api", "/member"],
    },
    sitemap: "https://tgpi-sonatoni.vercel.app/sitemap.xml",
  };
}
