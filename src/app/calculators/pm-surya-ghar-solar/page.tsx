"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function SolarCalculatorPage() {
  const { lang } = useLanguage();
  const [bill, setBill] = useState(3000);

  const recommendedKw = Math.min(10, Math.max(1, Math.round(bill / 1000)));
  const grossCost = recommendedKw * 60000;
  const subsidy =
    recommendedKw <= 2
      ? recommendedKw * 30000
      : Math.min(78000, 60000 + (recommendedKw - 2) * 18000);
  const netCost = Math.max(0, grossCost - subsidy);
  const monthlySavings = Math.round(bill * 0.85);
  const paybackYears = (netCost / (monthlySavings * 12)).toFixed(1);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href="/" className="text-sm font-medium text-emerald-600 hover:underline">
          ← {lang === "en" ? "Back to Home" : "मुख्य पानावर जा"}
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {lang === "en"
            ? "PM-Surya Ghar Rooftop Solar Subsidy Calculator"
            : "पीएम-सूर्य घर रूफटॉप सोलर सबसिडी कॅल्क्युलेटर"}
        </h1>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <label className="block text-sm font-semibold text-slate-700">
          {lang === "en" ? "Monthly Electricity Bill (₹)" : "मासिक वीज बिल (₹)"}:{" "}
          <span className="text-lg font-bold text-emerald-700">
            ₹{bill.toLocaleString("en-IN")}
          </span>
        </label>
        <input
          type="range"
          min={500}
          max={15000}
          step={250}
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
          className="mt-3 w-full accent-emerald-600"
        />

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">
              {lang === "en" ? "Recommended Size" : "योग्य सोलर क्षमता"}
            </div>
            <div className="text-xl font-bold text-slate-900">{recommendedKw} kW</div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4">
            <div className="text-xs text-emerald-700">
              {lang === "en" ? "Govt. Central Subsidy" : "केंद्र सरकार सबसिडी"}
            </div>
            <div className="text-xl font-bold text-emerald-700">
              ₹{subsidy.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">
              {lang === "en" ? "Est. Out-of-Pocket Cost" : "अंदाजित अंतिम खर्च"}
            </div>
            <div className="text-xl font-bold text-slate-900">
              ₹{netCost.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">
              {lang === "en" ? "Est. Payback Period" : "परतावा कालावधी"}
            </div>
            <div className="text-xl font-bold text-slate-900">
              ~{paybackYears} {lang === "en" ? "yrs" : "वर्षे"}
            </div>
          </div>
        </div>

        <Link
          href="/checklists/pm-surya-ghar-documents"
          className="mt-6 block w-full rounded-xl bg-emerald-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          {lang === "en" ? "View Required Document Checklist →" : "आवश्यक कागदपत्रांची यादी पहा →"}
        </Link>
      </div>
    </div>
  );
}
