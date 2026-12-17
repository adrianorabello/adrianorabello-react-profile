import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en, type Dictionary } from "./en";
import { de } from "./de";
import { pt } from "./pt";

export type Lang = "en" | "de" | "pt";

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "pt", label: "PT", name: "Português" },
];

const DEFAULT_LANG: Lang = "en";
const STORAGE_KEY = "lang";
const dictionaries: Record<Lang, Dictionary> = { en, de, pt };

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "de" || value === "pt";
}

// Priority: ?lang= in the URL (shareable links), then the saved choice, then English.
function initialLang(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Storage can be blocked (private mode); fall back to the default.
  }
  return DEFAULT_LANG;
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dictionaries[lang].meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore: the choice just won't persist.
    }
    // Keep a ?lang= in the address bar in sync, without adding history entries.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
