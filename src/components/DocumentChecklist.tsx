"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ChecklistData } from "@/data/schemes";
import { useLanguage } from "./LanguageProvider";

export function DocumentChecklist({ data }: { data: ChecklistData }) {
  const { lang } = useLanguage();
  const storageKey = `mahasahay_chk_${data.slug}`;
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, [storageKey]);

  const toggleItem = (id: string) => {
    setChecked((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const total = data.documents.length;
  const done = checked.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const handleWhatsAppShare = () => {
    const remaining = data.documents.filter((d) => !checked.includes(d.id));
    const listText =
      remaining.length > 0
        ? remaining.map((d) => `• ${d[lang]}`).join("\n")
        : lang === "en"
          ? "All documents are ready!"
          : "सर्व कागदपत्रे तयार आहेत!";

    const header =
      lang === "en"
        ? `${data.title.en}\nRemaining Documents (${remaining.length}/${total}):\n`
        : `${data.title.mr}\nउर्वरित कागदपत्रे (${remaining.length}/${total}):\n`;

    const url = `https://wa.me/?text=${encodeURIComponent(header + listText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href="/" className="text-sm font-medium text-emerald-600 hover:underline">
          ← {lang === "en" ? "Back to Home" : "मुख्य पानावर जा"}
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {data.title[lang]}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{data.subtitle[lang]}</p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span className="text-slate-700">
            {lang === "en" ? "Progress" : "तयारीची प्रगती"}
          </span>
          <span className="text-emerald-700">
            {done} / {total} ({pct}%)
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="mt-6 space-y-3">
          {data.documents.map((doc) => {
            const isChecked = checked.includes(doc.id);
            return (
              <li key={doc.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleItem(doc.id)}
                    className="mt-0.5 h-5 w-5 rounded border-slate-300 accent-emerald-600"
                  />
                  <span
                    className={`text-sm font-medium ${
                      isChecked ? "text-slate-400 line-through" : "text-slate-800"
                    }`}
                  >
                    {doc[lang]}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleWhatsAppShare}
            className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            {lang === "en"
              ? "Share Remaining on WhatsApp"
              : "उर्वरित यादी WhatsApp वर शेअर करा"}
          </button>
          <a
            href={data.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {lang === "en" ? "Official Portal ↗" : "अधिकृत पोर्टल ↗"}
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="text-base font-bold text-amber-900">
          {lang === "en"
            ? "Common Reasons Applications Get Rejected"
            : "अर्ज नाकारण्याची मुख्य कारणे"}
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-amber-800">
          {data.rejectionReasons[lang].map((reason, idx) => (
            <li key={idx}>{reason}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
