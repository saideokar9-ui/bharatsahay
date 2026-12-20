import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSchemes, toSlug } from "@/lib/schemes-server";

export const dynamic = "force-static";

const STATIC_LIMIT = 300;

function getFeaturedSchemes() {
  return getAllSchemes()
    .filter((s) => s.slug && s.title)
    .slice(0, STATIC_LIMIT);
}

export function generateStaticParams() {
  return getFeaturedSchemes().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = getAllSchemes().find((s) => s.slug === slug);
  if (!scheme) return { title: "Scheme Details | BharatSahay" };

  const location = scheme.state || "India";
  return {
    title: `${scheme.title} (${location}) — Benefits & Official Link`,
    description:
      scheme.subtitle ||
      `Check benefits, eligibility, ministry details, and the official portal link for ${scheme.title} (${location}).`,
    alternates: {
      canonical: `https://bharatsahay.vercel.app/scheme/${slug}`,
    },
  };
}

export default async function SchemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scheme = getAllSchemes().find((s) => s.slug === slug);
  if (!scheme) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: scheme.title,
    description: scheme.subtitle || scheme.benefit || "",
    serviceType: scheme.category || "Government Welfare Scheme",
    areaServed: scheme.state || "India",
    provider: {
      "@type": "GovernmentOrganization",
      name: scheme.ministry || "Government of India",
    },
    url: `https://bharatsahay.vercel.app/scheme/${scheme.slug}`,
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 text-sm text-slate-600">
        <Link href="/" className="hover:text-blue-700 hover:underline">
          Home
        </Link>
        {scheme.state && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/state/${toSlug(scheme.state)}`}
              className="hover:text-blue-700 hover:underline"
            >
              {scheme.state}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="font-medium text-slate-900">{scheme.title}</span>
      </nav>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-4 flex flex-wrap gap-2 text-xs">
          {scheme.category && (
            <Link
              href={`/category/${toSlug(scheme.category)}`}
              className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700 hover:bg-blue-100"
            >
              {scheme.category}
            </Link>
          )}
          {scheme.state && (
            <Link
              href={`/state/${toSlug(scheme.state)}`}
              className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-800 hover:bg-amber-100"
            >
              {scheme.state}
            </Link>
          )}
          {scheme.level && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              {scheme.level}
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{scheme.title}</h1>
        {scheme.subtitle && (
          <p className="mt-3 text-base leading-relaxed text-slate-700">{scheme.subtitle}</p>
        )}

        <dl className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Ministry / Department
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {scheme.ministry || "Government of India"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Key Benefit
            </dt>
            <dd className="mt-1 text-sm font-medium text-emerald-700">
              {scheme.benefit || "Refer to official portal"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              State / Coverage
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {scheme.state || "All India"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Documents Required
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {scheme.docsCount ? `${scheme.docsCount} standard documents` : "See checklist"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {scheme.officialUrl && (
            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Visit Official Portal →
            </a>
          )}
          <Link
            href="/checklist"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Open Document Checklist
          </Link>
        </div>
      </article>
    </main>
  );
}
