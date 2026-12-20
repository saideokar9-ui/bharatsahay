"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { LANGUAGES, type LangCode } from "@/data/translations";

type LanguageContextType = {
  lang: LangCode;
  setLang: (l: LangCode) => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
});

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: { pageLanguage: string; autoDisplay: boolean },
          elementId: string
        ) => void;
      };
    };
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    const saved = localStorage.getItem("bharatsahay_lang") as LangCode | null;
    if (saved) setLangState(saved);

    if (!document.getElementById("gt-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            { pageLanguage: "en", autoDisplay: false },
            "google_translate_element"
          );
        }
      };
      const script = document.createElement("script");
      script.id = "gt-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const triggerGoogleTranslate = (langCode: LangCode) => {
    const entry = LANGUAGES.find((l) => l.code === langCode);
    const gtCode = entry?.gtCode || "en";
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (select) {
      select.value = gtCode;
      select.dispatchEvent(new Event("change"));
    }
  };

  const setLang = (l: LangCode) => {
    setLangState(l);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = l;
    }
    localStorage.setItem("bharatsahay_lang", l);
    triggerGoogleTranslate(l);
    setTimeout(() => triggerGoogleTranslate(l), 400);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div id="google_translate_element" className="hidden" />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
