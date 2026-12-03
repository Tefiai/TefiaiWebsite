import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

const copy = {
  en: { eyebrow: 'Define your aesthetic', title: 'Find Your Style Identity', sub: 'Six signature directions, each engineered around silhouette, palette, and intent. Choose your starting point — Tefi refines the rest.', cta: 'Build My Style Avatar' },
  es: { eyebrow: 'Define tu estética', title: 'Encuentra Tu Identidad de Estilo', sub: 'Seis direcciones distintivas, cada una con su silueta, paleta e intención. Elige tu punto de partida — Tefi afina el resto.', cta: 'Crear Mi Avatar' },
  pt: { eyebrow: 'Defina sua estética', title: 'Encontre Sua Identidade de Estilo', sub: 'Seis direções marcantes, cada uma com silhueta, paleta e intenção. Escolha seu ponto de partida — a Tefi refina o resto.', cta: 'Criar Meu Avatar' },
};

export default function StyleIdentitySection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="identity" className="bg-[#FAFAF9] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#6E6457]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        {/* How your identity is built — official 4-step builder UI */}
        <div className="mt-12 rounded-[6px] overflow-hidden border border-[#1A1918]/8 shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] bg-white">
          <img src="/ui/style-builder.jpg" alt="Style Avatar builder — Body & Fit, Lifestyle, Preferences, Style DNA" className="w-full h-auto" loading="lazy" />
        </div>

        <div className="mt-10 text-center"><Btn to="/style-avatar">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
