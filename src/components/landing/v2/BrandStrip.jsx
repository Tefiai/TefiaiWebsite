import React from 'react';
import { useLang } from '@/lib/LanguageContext';

// The houses Tefi styles from — real logos (Wikimedia Commons sources, normalised to
// single-colour marks in /public/brands). Heights are set optically: wide wordmarks sit
// lower, compact marks taller, so every logo carries the same visual weight.
export const BRANDS = [
  { slug: 'zara', name: 'Zara', h: 34 },
  { slug: 'massimo-dutti', name: 'Massimo Dutti', h: 20 },
  { slug: 'mango', name: 'Mango', h: 17 },
  { slug: 'max-mara', name: 'Max Mara', h: 22 },
  { slug: 'cos', name: 'COS', h: 26 },
  { slug: 'other-stories', name: '& Other Stories', h: 22 },
  { slug: 'aritzia', name: 'Aritzia', h: 19 },
  { slug: 'alo', name: 'Alo', h: 28 },
];

const copy = {
  en: { eyebrow: 'The brands you love', line: 'Styled across the houses you already wear.', note: 'Brand names and logos are trademarks of their respective owners.' },
  es: { eyebrow: 'Las marcas que amas', line: 'Tu estilo, en las casas que ya usas.', note: 'Los nombres y logotipos son marcas registradas de sus respectivos dueños.' },
  pt: { eyebrow: 'As marcas que você ama', line: 'Seu estilo, nas casas que você já veste.', note: 'Nomes e logotipos são marcas registradas de seus respectivos donos.' },
};

export function BrandLogos({ dark = false, scale = 1, className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14 lg:justify-between lg:gap-x-8 ${className}`}>
      {BRANDS.map((b) => (
        <li key={b.slug} className="flex items-center">
          <img
            src={`/brands/${b.slug}.png`}
            alt={b.name}
            loading="lazy"
            decoding="async"
            style={{ height: Math.round(b.h * scale), filter: dark ? 'invert(1)' : undefined }}
            className="w-auto opacity-75 hover:opacity-100 transition-opacity duration-300 select-none"
            draggable="false"
          />
        </li>
      ))}
    </ul>
  );
}

export default function BrandStrip({ dark = false }) {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  return (
    <section aria-label={t.eyebrow} className={`${dark ? 'bg-[#0E0E0E]' : 'bg-[#EFEAE2]'} py-14 sm:py-16 px-6 sm:px-10`}>
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-6 mb-10 sm:mb-12">
          <p className={`flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase ${dark ? 'text-[#B5AC9F]' : 'text-[#6E6457]'}`}>
            <span className={`w-6 h-px ${dark ? 'bg-[#F7F3EC]/30' : 'bg-[#0E0E0E]/30'}`} />{t.eyebrow}
          </p>
          <p className={`font-serif italic font-normal text-[1.25rem] ${dark ? 'text-[#F7F3EC]/80' : 'text-[#2E2D2A]'}`}>{t.line}</p>
        </div>
        <div className="sm:hidden"><BrandLogos dark={dark} scale={0.82} className="!gap-x-9 !gap-y-7" /></div>
        <div className="hidden sm:block"><BrandLogos dark={dark} /></div>
        <p className={`mt-10 text-[10px] tracking-[0.06em] ${dark ? 'text-[#F7F3EC]/30' : 'text-[#0E0E0E]/35'}`}>{t.note}</p>
      </div>
    </section>
  );
}
