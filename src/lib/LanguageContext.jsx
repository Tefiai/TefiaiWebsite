import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({ lang: 'en', setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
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