import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUniqueCategories, getSchemesByCategorySlug, toSlug } from "@/lib/schemes-server";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getUniqueCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getSchemesByCategorySlug(slug);
  if (!data) return { title: "Category Schemes | BharatSahay" };

  return {
    title: `${data.name} Government Schemes in India (${data.schemes.length}+)`,
    description: `Explore ${data.schemes.length}+ Central and State Government of India schemes under ${data.name} with direct official application links.`,
    alternates: {
      canonical: `https://bharatsahay.vercel.app/category/${slug}`,
    },
  };
}

export default async function CategorySchemesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getSchemesByCategorySlug(slug);
  if (!data) notFound();

  const visibleSchemes = data.schemes.slice(0, 120);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 text-sm text-slate-600">
        <Link href="/" className="hover:text-blue-700 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-slate-900">{data.name} Schemes</span>
      </nav>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {data.name} Schemes in India
        </h1>
        <p className="mt-2 text-slate-600">
          Showing {visibleSchemes.length} of {data.schemes.length} verified schemes in{" "}
          <span className="font-medium text-slate-800">{data.name}</span>.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSchemes.map((scheme) => (
          <article
            key={scheme.slug}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
          >
            <div>
              <div className="mb-2 flex flex-wrap gap-2 text-xs">
                {scheme.state && (
                  <Link
                    href={`/state/${toSlug(scheme.state)}`}
                    className="rounded-full bg-amber-50 px-2.5 py-0.5 font-medium text-amber-800 hover:bg-amber-100"
                  >
                    {scheme.state}
                  </Link>
                )}
                {scheme.level && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-600">
                    {scheme.level}
                  </span>
                )}
              </div>
              <h2 className="text-base font-semibold text-slate-900">{scheme.title}</h2>
              {scheme.subtitle && (
                <p className="mt-1.5 line-clamp-3 text-sm text-slate-600">{scheme.subtitle}</p>
              )}
              {scheme.benefit && (
                <p className="mt-2 text-xs font-medium text-emerald-700">{scheme.benefit}</p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="truncate pr-2 text-slate-500">
                {scheme.ministry || "Government of India"}
              </span>
              {scheme.officialUrl && (
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-semibold text-blue-700 hover:underline"
                >
                  Official Portal →
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
