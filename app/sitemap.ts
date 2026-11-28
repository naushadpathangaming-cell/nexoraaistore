import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nexoraaistore.vercel.app";

  const products = [
  "hulk",
  "ai-talking-objects",
  "kids",
  "ai-health-talking",
  "cartoon-story",
  "ai-skeleton",
  "hindi-fact",
  "ai-cat-story",
  "usa-luxury-lifestyle",
  "ai-baby-dancing",
  "all-in-one",
  "bike-rider",
  "korean-girls",
  "doraemon-reels",
  "ai-hot-model",
];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    ...products.map((slug) => ({
      url: `${baseUrl}/product/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}