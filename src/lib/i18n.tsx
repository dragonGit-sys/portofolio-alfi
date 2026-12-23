"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { contentByLocale, type Locale, type PortfolioContent } from "@/fixtures/profile";

const STORAGE_KEY = "portfolio.locale";

type I18nValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  c: PortfolioContent;
};

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === "en" || stored === "id") {
      setLocaleState(stored);
      return;
    }
    if (navigator.language?.toLowerCase().startsWith("id")) {
      setLocaleState("id");
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in embedded previews; the switch still works for this session.
    }
  }, []);

  useEffect(() => {
    const title = contentByLocale[locale].meta.title;
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
    document.title = title;
    const observer = new MutationObserver(() => {
      if (document.title !== title) document.title = title;
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, c: contentByLocale[locale] }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside LanguageProvider");
  return context;
}
