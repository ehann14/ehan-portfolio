"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { en } from "@/data/translations";

type Lang = "id" | "en";

const LanguageContext = createContext<{ lang: Lang; toggle: () => void }>({ lang: "id", toggle: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("id");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "en") setLang("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggle() {
    const next = lang === "id" ? "en" : "id";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  }

  return <LanguageContext.Provider value={{ lang, toggle }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

// Teks Indonesia dipakai sebagai kunci; jika belum ada terjemahan, teks asli yang tampil
export function useT() {
  const { lang } = useLanguage();
  return (text: string) => (lang === "en" ? en[text] ?? text : text);
}

export function T({ children }: { children: string }) {
  return <>{useT()(children)}</>;
}