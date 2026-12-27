import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { LanguageCode } from "../lib/route";

export type { LanguageCode };
export type Dictionary = Record<string, string>;

export const LANGUAGES: { code: LanguageCode; nativeName: string }[] = [
  { code: "en", nativeName: "English" },
  { code: "ko", nativeName: "한국어" },
  { code: "ja", nativeName: "日本語" },
  { code: "zh", nativeName: "简体中文" },
  { code: "th", nativeName: "ไทย" },
  { code: "fr", nativeName: "Français" },
  { code: "es", nativeName: "Español" },
  { code: "pt", nativeName: "Português" },
  { code: "ka", nativeName: "ქართული" },
  { code: "ru", nativeName: "Русский" },
  { code: "uk", nativeName: "Українська" },
];

const loaders = import.meta.glob<Dictionary>("../i18n/*.json", { import: "default" });
export const loadDictionary = (lang: LanguageCode) => loaders[`../i18n/${lang}.json`]();

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface ProviderProps extends Omit<LanguageContextType, "t"> {
  dictionary: Dictionary;
  onMissing?: (key: string) => void;
  children: ReactNode;
}

export function LanguageProvider({ language, dictionary, setLanguage, onMissing, children }: ProviderProps) {
  const value = useMemo(() => {
    const translated = new Set(Object.values(dictionary));
    const t = (key: string) => {
      if (!key) return "";
      const text = key.trim();
      const hit = dictionary[text];
      if (hit) return hit;
      if (!translated.has(text)) onMissing?.(text);
      return key;
    };
    return { language, setLanguage, t };
  }, [language, dictionary, setLanguage, onMissing]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation must be used within a LanguageProvider");
  return context;
}

export function Translate({ children }: { children: string }) {
  return <>{useTranslation().t(children)}</>;
}

/** Copies the data with the given keys translated, however deeply the strings are nested. */
export function useTranslatedData<T extends object>(data: T[], keys: string[]): { translatedData: T[] } {
  const { language, t } = useTranslation();
  const keyList = keys.join(",");
  const translatedData = useMemo(() => {
    const walk = (value: unknown): unknown => {
      if (typeof value === "string") return /^(https?:|\/|data:)/.test(value) ? value : t(value);
      if (Array.isArray(value)) return value.map(walk);
      if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v)]));
      return value;
    };
    return data.map((item) => {
      const copy = { ...item } as Record<string, unknown>;
      for (const key of keyList.split(",")) {
        if (copy[key] === undefined) continue;
        copy[key] = language === "ko" && (key === "name" || key === "title") && copy.koreanName ? copy.koreanName : walk(copy[key]);
      }
      return copy as T;
    });
  }, [data, keyList, language, t]);
  return { translatedData };
}
