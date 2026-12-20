"use client";

import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CATEGORIES,
  INDIA_SCHEMES,
  STATES,
  type CategoryId,
  type IndiaScheme,
} from "@/data/india-schemes";
import { loadAllSchemes } from "@/lib/schemesApi";
import { UI_STRINGS } from "@/data/translations";

const PAGE_SIZE = 24;

export default function HomePage() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang];

  const [schemes, setSchemes] = useState<IndiaScheme[]>(INDIA_SCHEMES);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId>("all");
  const [selectedState, setSelectedState] = useState("All India");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    loadAllSchemes().then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setSchemes(data);
      }
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setPage(1);
  }, [query, category, selectedState]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schemes.filter((s) => {
      const matchCat = category === "all" || s.category === category;
      const matchState =
        selectedState === "All India" ||
        s.state === "All India" ||
        s.state === selectedState;
      const matchQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.ministry.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchState && matchQuery;
    });
  }, [schemes, query, category, selectedState]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="space-y-8">
      {/* Government Hero Section */}
      <section className="rounded-lg border border-slate-300 border-l-4 border-l-[#FF9933] bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-2 rounded border border-[#003366]/20 bg-[#F0F4F8] px-3 py-1 text-xs font-bold text-[#003366]">
          {t.heroBadge}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#002855] sm:text-4xl">
          {t.heroTitle}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
          {t.heroSub}
        </p>

        {/* Search + State Filter */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#003366] focus:bg-white sm:col-span-2"
          />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-[#003366] focus:bg-white"
          >
            {STATES.map((st) => (
              <option key={st} value={st}>
                {st === "All India" ? t.allStates : st}
              </option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                category === c.id
                  ? "border-[#003366] bg-[#003366] text-white"
                  : "border-slate-300 bg-slate-50 text-slate-700 hover:border-[#003366] hover:text-[#003366]"
              }`}
            >
              {c.id === "all" ? t.allCategories : (t.categories[c.id] || c.label)}
            </button>
          ))}
        </div>
      </section>

      {/* Schemes Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between border-b border-slate-300 pb-2">
          <h2 className="text-lg font-bold text-[#002855]">
            {loading ? "Loading..." : `${filtered.length} ${t.showingCount}`}
          </h2>
          <a
            href="https://www.myscheme.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#003366] hover:underline"
          >
            myScheme.gov.in (5,270+ Schemes) ↗
          </a>
        </div>

        {paginated.length === 0 ? (
          <div className="rounded-lg border border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            {t.noResults}
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((s) => (
                <a
                  key={s.slug}
                  href={s.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-slate-300 border-t-4 border-t-[#003366] bg-white p-5 shadow-sm transition hover:border-[#138808]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="rounded bg-[#003366]/10 px-2 py-0.5 text-[#003366]">
                        {s.level} • {s.state}
                      </span>
                      <span className="text-[#138808]">{s.benefit}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-[#003366]">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">
                      {s.ministry}
                    </p>
                    <p className="mt-2 text-xs text-slate-600">{s.subtitle}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs font-bold text-[#003366]">
                    <span>
                      {s.docsCount} {t.docsNeeded}
                    </span>
                    <span>{t.officialPortal}</span>
                  </div>
                </a>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-md border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#003366] disabled:opacity-40"
                >
                  ← Previous
                </button>
                <span className="text-xs font-semibold text-slate-700">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-md border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#003366] disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
