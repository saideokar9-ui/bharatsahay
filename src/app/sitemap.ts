import type { MetadataRoute } from "next";
import { getAllSchemes, getUniqueStates, getUniqueCategories } from "@/lib/schemes-server";

export const dynamic = "force-static";

const BASE_URL = "https://bharatsahay.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const stateUrls: MetadataRoute.Sitemap = getUniqueStates().map((s) => ({
    url: `${BASE_URL}/state/${s.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoryUrls: MetadataRoute.Sitemap = getUniqueCategories().map((c) => ({
    url: `${BASE_URL}/category/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const schemeUrls: MetadataRoute.Sitemap = getAllSchemes()
    .filter((s) => s.slug && s.title)
    .slice(0, 300)
    .map((s) => ({
      url: `${BASE_URL}/scheme/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/eligibility`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/checklist`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...stateUrls,
    ...categoryUrls,
    ...schemeUrls,
  ];
}
