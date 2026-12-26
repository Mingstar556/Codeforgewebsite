import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { BiText, Lang } from '../data/projects';
import { COPY } from './translations';

interface LanguageContextValue {
  lang: Lang;
  langSeq: number;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (typeof COPY)[Lang];
  bi: (text: BiText) => string;
}

const STORAGE_KEY = 'codeforge-lang';
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'km' || saved === 'cn' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [langSeq, setLangSeq] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState((prev) => {
      if (prev === next) return prev;
      setLangSeq((n) => n + 1);
      return next;
    });
  };
  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'km' : prev === 'km' ? 'cn' : 'en'));
    setLangSeq((n) => n + 1);
  };
  const t = COPY[lang];
  const bi = (text: BiText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, langSeq, setLang, toggleLang, t, bi }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
