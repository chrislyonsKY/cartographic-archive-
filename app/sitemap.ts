import type { MetadataRoute } from "next";
import { records } from "@/lib/archive";

const publicOrigin = "https://chrislyonsky.github.io/cartographic-archive-";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${publicOrigin}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${publicOrigin}/methodology/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...records.map((record) => ({
      url: `${publicOrigin}/archive/${record.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
