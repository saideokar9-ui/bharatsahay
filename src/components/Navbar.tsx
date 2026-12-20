"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const { lang, toggleLang } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm text-white">
            M
          </span>
          <span className="text-lg tracking-tight">MahaSahay</span>
        </Link>

        <nav className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/calculators/pm-surya-ghar-solar"
            className="hidden text-slate-600 hover:text-emerald-700 sm:inline"
          >
            {lang === "en" ? "Solar Calculator" : "सोलर कॅल्क्युलेटर"}
          </Link>
          <button
            onClick={toggleLang}
            className="rounded-full border border-emerald-600 px-3 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            {lang === "en" ? "मराठी" : "English"}
          </button>
        </nav>
      </div>
    </header>
  );
}
