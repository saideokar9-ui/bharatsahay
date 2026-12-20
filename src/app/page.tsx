"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CATEGORIES,
  INDIA_SCHEMES,
  STATES,
  type CategoryId,
} from "@/data/india-schemes";

export default function HomePage() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId>("all");
  const [selectedState, setSelectedState] = useState("All India");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIA_SCHEMES.filter((s) => {
      const matchCat = category === "all" || s.category === category;
      const matchState =
        selectedState === "All India" ||
        s.state === "All India" ||
        s.state === selectedState;
      const matchQuery =
        !q ||
        s.title.en.toLowerCase().includes(q) ||
        s.title.mr.toLowerCase().includes(q) ||
        s.subtitle.en.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchState && matchQuery;
    });
  }, [query, category, selectedState]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {lang === "en"
            ? "All India • Central & State Schemes • Free"
            : "संपूर्ण भारत • केंद्र व राज्य योजना • मोफत"}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {lang === "en"
            ? "Find Every Government Scheme You Qualify For"
            : "तुमच्यासाठी पात्र असलेली प्रत्येक शासकीय योजना शोधा"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          {lang === "en"
            ? "Search across agriculture, education, health, housing, business, women, banking, energy & social welfare across all Indian states."
            : "शेती, शिक्षण, आरोग्य, घरकुल, व्यवसाय, महिला, बँकिंग, सोलर आणि सामाजिक कल्याण योजना एकाच ठिकाणी."}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "en"
                ? "Search schemes (e.g. PM-KISAN, Solar, Scholarship)..."
                : "योजना शोधा (उदा. किसान, सोलर, शिष्यवृत्ती)..."
            }
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white sm:col-span-2"
          />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500 focus:bg-white"
          >
            {STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === c.id
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {c[lang]}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === "en"
              ? `Showing ${filtered.length} Government Schemes`
              : `${filtered.length} शासकीय योजना`}
          </h2>
          <Link
            href="/calculators/pm-surya-ghar-solar"
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            {lang === "en" ? "Solar Subsidy Calculator →" : "सोलर कॅल्क्युलेटर →"}
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 ring-1 ring-slate-200">
            {lang === "en"
              ? "No schemes match your search. Try resetting filters."
              : "कोणतीही योजना आढळली नाही. कृपया फिल्टर बदला."}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <a
                key={s.slug}
                href={s.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:ring-emerald-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700">
                      {s.level} • {s.state}
                    </span>
                    <span className="text-slate-500">{s.benefit}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {s.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">
                    {s.subtitle[lang]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-700">
                  <span>{s.documents.length} {lang === "en" ? "docs needed" : "कागदपत्रे"}</span>
                  <span>{lang === "en" ? "Official Portal ↗" : "अधिकृत पोर्टल ↗"}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
