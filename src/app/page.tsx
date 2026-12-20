"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { CHECKLISTS } from "@/data/schemes";

type PersonaFilter = "all" | "student" | "homeowner" | "farmer";

export default function HomePage() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<PersonaFilter>("all");

  const filteredChecklists =
    filter === "all"
      ? CHECKLISTS
      : CHECKLISTS.filter((c) => c.persona === filter);

  const personas: { id: PersonaFilter; en: string; mr: string }[] = [
    { id: "all", en: "All", mr: "सर्व" },
    { id: "student", en: "College Student", mr: "कॉलेज विद्यार्थी" },
    { id: "homeowner", en: "Homeowner (Solar)", mr: "घरमालक (सोलर)" },
    { id: "farmer", en: "Farmer", mr: "शेतकरी" },
  ];

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {lang === "en" ? "Zero-API • Free • Bilingual" : "मोफत • सोपे • मराठी व इंग्रजी"}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {lang === "en"
            ? "Government Subsidy Calculator & Document Checklists"
            : "शासकीय सबसिडी कॅल्क्युलेटर आणि कागदपत्रे यादी"}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          {lang === "en"
            ? "See exactly how much subsidy you get versus what you pay, and prepare every required document before applying."
            : "तुम्हाला किती सबसिडी मिळेल आणि किती खर्च येईल हे त्वरित पहा, तसेच अर्ज करण्यापूर्वी आवश्यक कागदपत्रे तयार ठेवा."}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setFilter(p.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === p.id
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {p[lang]}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          {lang === "en" ? "Interactive Calculators" : "सबसिडी कॅल्क्युलेटर"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/calculators/pm-surya-ghar-solar"
            className="group rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:ring-emerald-500"
          >
            <div className="text-sm font-semibold text-emerald-600">
              {lang === "en" ? "Homeowners" : "घरमालकांसाठी"}
            </div>
            <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
              {lang === "en"
                ? "PM-Surya Ghar Rooftop Solar Calculator"
                : "पीएम-सूर्य घर सोलर सबसिडी कॅल्क्युलेटर"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {lang === "en"
                ? "Estimate kW size, up to ₹78,000 subsidy, net cost & payback period."
                : "विज बिलानुसार योग्य kW, ₹७८,००० पर्यंत सबसिडी आणि खर्चाचा अंदाज पहा."}
            </p>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          {lang === "en" ? "Document Checklists & Rejection Fixes" : "आवश्यक कागदपत्रे यादी"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {filteredChecklists.map((item) => (
            <Link
              key={item.slug}
              href={`/checklists/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:ring-emerald-500"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.subtitle[lang]}</p>
              </div>
              <span className="mt-4 inline-block text-xs font-semibold text-emerald-600">
                {lang === "en" ? "Open Checklist →" : "यादी पहा →"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
