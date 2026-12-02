import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Site language. English is the default; Korean is a full translation.
 * The choice is remembered in this browser (and can be forced with ?lang=ko or ?lang=en).
 */
export type Lang = "en" | "ko";

// Renamed once so every visitor starts in English again after the switch moved to the header.
const STORAGE_KEY = "lindy-lang-v2";

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "ko" || fromUrl === "en") return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ko" || saved === "en") return saved;
  } catch {
    // Storage can be blocked (private mode, sandboxed previews); fall back to English.
  }
  return "en";
}

type LangState = { lang: Lang; setLang: (lang: Lang) => void };
const LangContext = createContext<LangState>({ lang: "en", setLang: () => {} });

export function LangProvider({ children, titles }: { children: ReactNode; titles?: Record<Lang, string> }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Keep <html lang> and the tab title in sync, so screen readers and fonts switch too.
  useEffect(() => {
    document.documentElement.lang = lang;
    if (titles) document.title = titles[lang];
  }, [lang, titles]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not saved; the choice still applies until the page is closed.
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Picks the value for the current language from an { en, ko } pair. */
export function usePick<T>(pair: Record<Lang, T>): T {
  return pair[useLang().lang];
}
