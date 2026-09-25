import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://lab-2.jp", changeFrequency: "monthly", priority: 1 },
    { url: "https://lab-2.jp/profile", changeFrequency: "monthly", priority: 0.8 },
  ];
}
