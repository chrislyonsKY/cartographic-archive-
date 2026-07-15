import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://chrislyonsky.github.io/cartographic-archive-/sitemap.xml",
  };
}
