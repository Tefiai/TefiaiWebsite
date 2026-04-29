import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({ lang: 'en', toggle: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const toggle = () => setLang(l => l === 'en' ? 'es' : 'en');
  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

export function T({ en, es, className = '' }) {
  const { lang } = useLang();
  return <span className={className}>{lang === 'en' ? en : es}</span>;
}