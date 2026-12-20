import fs from "fs";
import path from "path";

export type SchemeRecord = {
  slug: string;
  title: string;
  subtitle?: string;
  ministry?: string;
  category?: string;
  level?: string;
  state?: string;
  benefit?: string;
  officialUrl?: string;
  docsCount?: number;
};

let cachedSchemes: SchemeRecord[] | null = null;

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAllSchemes(): SchemeRecord[] {
  if (cachedSchemes) return cachedSchemes;
  const filePath = path.join(process.cwd(), "public", "data", "all-schemes.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  cachedSchemes = JSON.parse(raw) as SchemeRecord[];
  return cachedSchemes;
}

export function getUniqueStates(): { name: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const s of getAllSchemes()) {
    const state = (s.state || "").trim();
    if (!state) continue;
    counts.set(state, (counts.get(state) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, slug: toSlug(name), count }))
    .filter((item) => item.slug.length > 0)
    .sort((a, b) => b.count - a.count);
}

export function getUniqueCategories(): { name: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const s of getAllSchemes()) {
    const cat = (s.category || "").trim();
    if (!cat) continue;
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, slug: toSlug(name), count }))
    .filter((item) => item.slug.length > 0)
    .sort((a, b) => b.count - a.count);
}

export function getSchemesByStateSlug(slug: string): { name: string; schemes: SchemeRecord[] } | null {
  const match = getUniqueStates().find((st) => st.slug === slug);
  if (!match) return null;
  const schemes = getAllSchemes().filter((s) => toSlug((s.state || "").trim()) === slug);
  return { name: match.name, schemes };
}

export function getSchemesByCategorySlug(slug: string): { name: string; schemes: SchemeRecord[] } | null {
  const match = getUniqueCategories().find((c) => c.slug === slug);
  if (!match) return null;
  const schemes = getAllSchemes().filter((s) => toSlug((s.category || "").trim()) === slug);
  return { name: match.name, schemes };
}
