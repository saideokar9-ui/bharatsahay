"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { LANGUAGES, UI_STRINGS, type LangCode } from "@/data/translations";

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = UI_STRINGS[lang];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Indian Tricolor Accent Bar */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/3 bg-[#FF9933]" />
        <div className="w-1/3 bg-white" />
        <div className="w-1/3 bg-[#138808]" />
      </div>

      {/* Top Official Strip */}
      <div className="bg-[#002855] px-4 py-1 text-[11px] font-medium text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span>{t.heroBadge}</span>
          <span className="hidden sm:inline">myScheme • API Setu Ready</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-slate-200 px-4 py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            {/* Simple Ashoka-inspired Chakra SVG Emblem */}
            <svg
              className="h-10 w-10 text-[#003366]"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="28" stroke="#003366" strokeWidth="3.5" />
              <circle cx="32" cy="32" r="6" fill="#003366" />
              <path
                d="M32 4V26M32 38V60M4 32H26M38 32H60M12.2 12.2L27.8 27.8M36.2 36.2L51.8 51.8M51.8 12.2L36.2 27.8M27.8 36.2L12.2 51.8"
                stroke="#003366"
                strokeWidth="2"
              />
            </svg>
            <div>
              <div className="text-lg font-extrabold leading-tight text-[#003366]">
                {t.portalName}
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                {t.portalSub}
              </div>
            </div>
          </Link>

          {/* 12-Language Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              aria-label="Select Language"
              className="rounded-lg border border-[#003366]/30 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#003366] outline-none focus:border-[#003366]"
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
