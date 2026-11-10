"use client";

import * as React from "react";
import { dict, type Lang } from "@/lib/translations";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (typeof dict)["en"];
  isRtl: boolean;
};

const Ctx = React.createContext<LangCtx | null>(null);

const STORAGE_KEY = "bb-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("en");

  // read initial language from localStorage
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "en" || saved === "fa") setLangState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  // sync <html dir> and lang attribute
  React.useEffect(() => {
    const isRtl = lang === "fa";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }, [lang]);

  const setLang = React.useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = React.useCallback(() => {
    setLang(lang === "en" ? "fa" : "en");
  }, [lang, setLang]);

  const value = React.useMemo<LangCtx>(
    () => ({
      lang,
      setLang,
      toggle,
      t: dict[lang] as unknown as (typeof dict)["en"], // both languages share one shape
      isRtl: lang === "fa",
    }),
    [lang, setLang, toggle]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
