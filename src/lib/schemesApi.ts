import { INDIA_SCHEMES, type IndiaScheme } from "@/data/india-schemes";

export async function getAllSchemes(): Promise<IndiaScheme[]> {
  const liveEndpoint = process.env.NEXT_PUBLIC_SCHEMES_API_URL;
  if (liveEndpoint) {
    try {
      const res = await fetch(liveEndpoint, { next: { revalidate: 86400 } });
      if (res.ok) return (await res.json()) as IndiaScheme[];
    } catch {
      // Fallback to verified static dataset
    }
  }
  return INDIA_SCHEMES;
}

export function getSchemeBySlug(slug: string): IndiaScheme | undefined {
  return INDIA_SCHEMES.find((s) => s.slug === slug);
}
