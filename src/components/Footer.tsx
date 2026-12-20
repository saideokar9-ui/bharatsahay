"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { UI_STRINGS } from "@/data/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang];

  return (
    <footer className="mt-12 border-t-4 border-[#003366] bg-[#002855] px-4 py-6 text-center text-xs text-slate-200">
      <div className="mx-auto max-w-6xl space-y-1.5">
        <p className="font-semibold text-white">
          {t.portalName} — {t.portalSub}
        </p>
        <p className="text-slate-300">{t.disclaimer}</p>
      </div>
    </footer>
  );
}
