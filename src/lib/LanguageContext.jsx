import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({ lang: 'en', setLang: () => {} });
const SUPPORTED = ['en', 'es', 'pt'];
const KEY = 'agenttefi_lang';

// First visit: follow the browser (LatAm visitors land in Spanish/Portuguese).
// After that: whatever the visitor last picked.
function initialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(nav)) return nav;
  } catch { /* storage unavailable */ }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const setLang = (l) => { if (SUPPORTED.includes(l)) setLangState(l); };
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

// Helper: returns the right string for current lang
// usage: t({ en: '...', es: '...', pt: '...' }, lang)
export function t(obj, lang) {
  return obj[lang] ?? obj['en'];
}

export function T({ en, es, pt, className = '' }) {
  const { lang } = useLang();
  const text = lang === 'es' ? es : lang === 'pt' ? pt : en;
  return <span className={className}>{text ?? en}</span>;
}
