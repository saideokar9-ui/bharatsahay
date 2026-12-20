"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LANGUAGES, UI_STRINGS, type LangCode } from "@/data/translations";

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = UI_STRINGS[lang];

  return (
    <header className="w-full bg-white shadow-sm">
      {/* Top Indian Tricolor Strip */}
      <div className="flex h-1.5 w-full">
        <div className="h-full w-1/3 bg-[#FF9933]" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-[#138808]" />
      </div>

      {/* Official Government Utility Bar */}
      <div className="w-full bg-[#0B1F3A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] font-medium tracking-wide sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF9933]" />
            <span>{t.heroBadge}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-slate-300 sm:flex">
              <span className="rounded border border-slate-500 px-1 text-[10px]">A-</span>
              <span className="rounded border border-slate-400 px-1 text-[10px] font-bold text-white">A</span>
              <span className="rounded border border-slate-500 px-1 text-[10px]">A+</span>
            </span>
            <span className="hidden h-3 w-px bg-slate-600 sm:inline-block" />
            <span className="font-semibold text-[#FFD166]">
              myScheme • API Setu Ready
            </span>
          </div>
        </div>
      </div>

      {/* Main Identity Header with Formal Navy Border */}
      <div className="border-b-4 border-b-[#003366] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3.5">
            {/* Ashoka-Inspired Chakra Emblem */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#003366] bg-slate-50 p-1">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full text-[#003366]"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                aria-label="National Portal Emblem"
              >
                <circle cx="50" cy="50" r="44" />
                <circle cx="50" cy="50" r="9" fill="currentColor" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = 50 + 9 * Math.cos(angle);
                  const y1 = 50 + 9 * Math.sin(angle);
                  const x2 = 50 + 44 * Math.cos(angle);
                  const y2 = 50 + 44 * Math.sin(angle);
                  return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="2.2" />;
                })}
              </svg>
            </div>

            <div>
              <div className="text-xl font-extrabold leading-tight tracking-tight text-[#002855] sm:text-2xl">
                {t.portalName}
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {t.portalSub}
              </div>
            </div>
          </div>

          {/* Right: Official Language Switcher */}
          <div className="flex items-center gap-2">
            <label htmlFor="lang-select" className="hidden text-xs font-bold text-[#003366] sm:inline">
              Language:
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              className="rounded-md border-2 border-[#003366]/30 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#002855] outline-none transition focus:border-[#003366] focus:bg-white sm:text-sm"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
