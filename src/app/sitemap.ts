import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mega-dragon-riobamba.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-26";

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/categorias`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/promociones`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/ubicacion`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
