"use client";

import { createContext, useContext, useMemo, useState } from "react";

export type Locale = "en" | "ko";

export type Bilingual = {
  en: string;
  ko: string;
};

type LanguageContextValue = {
  locale: Locale;
  toggleLocale: () => void;
  t: (text: Bilingual) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ko");

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      toggleLocale: () => setLocale((current) => (current === "ko" ? "en" : "ko")),
      t: (text) => text[locale],
    }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
