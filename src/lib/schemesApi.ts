import { INDIA_SCHEMES, type IndiaScheme } from "@/data/india-schemes";

export async function loadAllSchemes(): Promise<IndiaScheme[]> {
  const liveEndpoint = process.env.NEXT_PUBLIC_SCHEMES_API_URL;
  if (liveEndpoint) {
    try {
      const res = await fetch(liveEndpoint);
      if (res.ok) return (await res.json()) as IndiaScheme[];
    } catch {
      // Fallback to local JSON or static dataset
    }
  }
  try {
    const res = await fetch("/data/all-schemes.json");
    if (res.ok) return (await res.json()) as IndiaScheme[];
  } catch {
    // Fallback to built-in 32 Central schemes
  }
  return INDIA_SCHEMES;
}
