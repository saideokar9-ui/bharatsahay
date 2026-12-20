"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Scheme = {
  slug: string;
  title: string;
  subtitle?: string;
  ministry?: string;
  category?: string;
  level?: string;
  state?: string;
  benefit?: string;
  officialUrl?: string;
};

const DEFAULT_DOCS = [
  { id: "aadhaar", label: "Aadhaar Card (original + photocopy)" },
  { id: "pan", label: "PAN Card" },
  { id: "income", label: "Income Certificate (Tahsildar / e-District)" },
  { id: "caste", label: "Caste / Category Certificate (if applicable)" },
  { id: "domicile", label: "Domicile / Residence Certificate" },
  { id: "bank", label: "Bank Passbook (DBT / Aadhaar-seeded account)" },
  { id: "photo", label: "Passport-size Photographs (2–4 copies)" },
  { id: "ration", label: "Ration Card" },
  { id: "mobile", label: "Mobile Number linked with Aadhaar (for OTP)" },
];

const SAVED_KEY = "bharatsahay_saved_slugs";
const DOCS_KEY = "bharatsahay_checked_docs";

export function ChecklistHub() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const s = localStorage.getItem(SAVED_KEY);
      if (s) setSavedSlugs(JSON.parse(s));
      const d = localStorage.getItem(DOCS_KEY);
      if (d) setCheckedDocs(JSON.parse(d));
    } catch {
      // ignore storage errors
    }

    fetch("/data/all-schemes.json")
      .then((res) => res.json())
      .then((data: Scheme[]) => {
        setSchemes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function toggleSave(slug: string) {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((x) => x !== slug) : [slug, ...prev];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function toggleDoc(id: string) {
    setCheckedDocs((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(DOCS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const savedSchemes = useMemo(
    () => schemes.filter((s) => savedSlugs.includes(s.slug)),
    [schemes, savedSlugs]
  );

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return schemes
      .filter((s) => {
        const hay = `${s.title} ${s.category || ""} ${s.state || ""}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [schemes, search]);

  const completedCount = DEFAULT_DOCS.filter((d) => checkedDocs[d.id]).length;

  return (
    <div className="space-y-8">
      {/* Document Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Document Checklist ({completedCount}/{DEFAULT_DOCS.length} ready)
            </h2>
            <p className="text-sm text-slate-600">
              Tick off documents you already have. Saved automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 print:hidden"
          >
            Print Checklist
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DEFAULT_DOCS.map((doc) => {
            const checked = !!checkedDocs[doc.id];
            return (
              <label
                key={doc.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                  checked
                    ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                    : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleDoc(doc.id)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className={checked ? "line-through opacity-80" : ""}>{doc.label}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Saved Schemes */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            Saved Schemes ({savedSchemes.length})
          </h2>
          <Link
            href="/eligibility"
            className="text-sm font-semibold text-blue-700 hover:underline print:hidden"
          >
            Find more via Eligibility Checker →
          </Link>
        </div>

        {savedSchemes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            You haven&apos;t bookmarked any schemes yet. Use the quick search below to save schemes
            for later comparison.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedSchemes.map((scheme) => (
              <article
                key={scheme.slug}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{scheme.title}</h3>
                  {scheme.benefit && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-700">{scheme.benefit}</p>
                  )}
                  <p className="mt-1 text-xs text-slate-500">
                    {scheme.state || "India"} • {scheme.category || "General"}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => toggleSave(scheme.slug)}
                    className="font-medium text-rose-600 hover:underline print:hidden"
                  >
                    Remove
                  </button>
                  {scheme.officialUrl && (
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      Official Portal →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Quick Search to Bookmark */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:hidden">
        <h2 className="text-lg font-bold text-slate-900">Quick Bookmark a Scheme</h2>
        <p className="mt-1 text-sm text-slate-600">
          {loading
            ? "Loading scheme database..."
            : `Search across ${schemes.length.toLocaleString()} schemes and save them to your list.`}
        </p>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search e.g. PM-KISAN, Ladki Bahin, Scholarship..."
          className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />

        {searchResults.length > 0 && (
          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {searchResults.map((scheme) => {
              const isSaved = savedSlugs.includes(scheme.slug);
              return (
                <div
                  key={scheme.slug}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">{scheme.title}</p>
                    <p className="text-xs text-slate-500">
                      {scheme.state || "India"} • {scheme.category || "General"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSave(scheme.slug)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isSaved
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`}
                  >
                    {isSaved ? "Saved ✓" : "+ Save"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
