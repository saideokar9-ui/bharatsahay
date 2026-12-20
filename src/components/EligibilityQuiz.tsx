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

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function EligibilityQuiz() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [selectedState, setSelectedState] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/data/all-schemes.json")
      .then((res) => res.json())
      .then((data: Scheme[]) => {
        if (active) {
          setSchemes(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const states = useMemo(() => {
    const set = new Set<string>();
    for (const s of schemes) {
      if (s.state && s.state.trim()) set.add(s.state.trim());
    }
    return ["All", ...Array.from(set).sort()];
  }, [schemes]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const s of schemes) {
      if (s.category && s.category.trim()) set.add(s.category.trim());
    }
    return ["All", ...Array.from(set).sort()];
  }, [schemes]);

  const levels = useMemo(() => {
    const set = new Set<string>();
    for (const s of schemes) {
      if (s.level && s.level.trim()) set.add(s.level.trim());
    }
    return ["All", ...Array.from(set).sort()];
  }, [schemes]);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return schemes.filter((s) => {
      if (selectedState !== "All" && (s.state || "").trim() !== selectedState) {
        return false;
      }
      if (selectedCategory !== "All" && (s.category || "").trim() !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== "All" && (s.level || "").trim() !== selectedLevel) {
        return false;
      }
      if (q) {
        const hay = `${s.title} ${s.subtitle || ""} ${s.benefit || ""} ${s.ministry || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [schemes, selectedState, selectedCategory, selectedLevel, keyword]);

  function resetAll() {
    setSelectedState("All");
    setSelectedCategory("All");
    setSelectedLevel("All");
    setKeyword("");
    setStep(1);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Progress Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Scheme Eligibility Finder</h2>
            <p className="text-sm text-slate-600">
              {loading
                ? "Loading 5,680+ government schemes..."
                : `Live matching across ${schemes.length.toLocaleString()} schemes`}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>

        <div className="mb-6 grid grid-cols-4 gap-2 text-center text-xs font-medium">
          {[
            { num: 1, label: "State" },
            { num: 2, label: "Category" },
            { num: 3, label: "Level" },
            { num: 4, label: "Keyword" },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
              className={`rounded-lg border px-2 py-2 transition ${
                step === item.num
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
              }`}
            >
              {item.num}. {item.label}
            </button>
          ))}
        </div>

        {/* Step Controls */}
        {step === 1 && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-800">
              Step 1: Select your State / UT
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {states.map((st) => (
                <option key={st} value={st}>
                  {st === "All" ? "All States & UTs" : st}
                </option>
              ))}
            </select>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Next: Category →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-800">
              Step 2: Choose a Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Next: Level →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-800">
              Step 3: Government Level
            </label>
            <div className="flex flex-wrap gap-2">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                    selectedLevel === lvl
                      ? "border-blue-600 bg-blue-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
                  }`}
                >
                  {lvl === "All" ? "Central & State" : lvl}
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Next: Keyword →
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-800">
              Step 4: Optional Keyword (e.g. scholarship, farmer, housing, loan)
            </label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Type a keyword to narrow results..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                ← Back
              </button>
              <span className="self-center text-sm font-semibold text-emerald-700">
                {filtered.length.toLocaleString()} matching schemes
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">
            Matching Schemes ({loading ? "..." : filtered.length.toLocaleString()})
          </h3>
          {!loading && filtered.length > 60 && (
            <span className="text-xs text-slate-500">
              Showing top 60 results — narrow filters for more specific matches.
            </span>
          )}
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Loading scheme database...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-slate-700">
              No schemes matched those exact filters.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, 60).map((scheme) => (
              <article
                key={scheme.slug}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
              >
                <div>
                  <div className="mb-2 flex flex-wrap gap-2 text-xs">
                    {scheme.category && (
                      <Link
                        href={`/category/${toSlug(scheme.category)}`}
                        className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700 hover:bg-blue-100"
                      >
                        {scheme.category}
                      </Link>
                    )}
                    {scheme.state && (
                      <Link
                        href={`/state/${toSlug(scheme.state)}`}
                        className="rounded-full bg-amber-50 px-2.5 py-0.5 font-medium text-amber-800 hover:bg-amber-100"
                      >
                        {scheme.state}
                      </Link>
                    )}
                  </div>
                  <h4 className="text-base font-semibold text-slate-900">{scheme.title}</h4>
                  {scheme.subtitle && (
                    <p className="mt-1.5 line-clamp-3 text-sm text-slate-600">{scheme.subtitle}</p>
                  )}
                  {scheme.benefit && (
                    <p className="mt-2 text-xs font-medium text-emerald-700">{scheme.benefit}</p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="truncate pr-2 text-slate-500">
                    {scheme.ministry || scheme.level || "Government of India"}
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
          </div>
        )}
      </div>
    </div>
  );
}
