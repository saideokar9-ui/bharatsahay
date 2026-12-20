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
            {/* Tricolor Vertical Bar + Tricolor I + Navy NDIA Logo */}
            <div className="flex items-center gap-3 shrink-0" aria-label="INDIA Logo">
              <div className="flex h-12 w-1.5 flex-col overflow-hidden rounded-[1px]">
                <div className="h-1/3 w-full bg-[#FF671F]" />
                <div className="h-1/3 w-full bg-white border-x border-slate-200" />
                <div className="h-1/3 w-full bg-[#046A38]" />
              </div>

              <div className="flex items-center select-none">
                {/* Tricolor "I" */}
                <span className="mr-[3px] flex h-8 w-5 overflow-hidden rounded-[1px] border border-slate-200">
                  <span className="h-full w-1/3 bg-[#FF671F]" />
                  <span className="h-full w-1/3 bg-white" />
                  <span className="h-full w-1/3 bg-[#046A38]" />
                </span>
                <span className="text-[32px] font-black leading-none tracking-tight text-[#000080]">
                  NDIA
                </span>
              </div>
            </div>

            <div className="border-l border-slate-300 pl-3.5">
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
