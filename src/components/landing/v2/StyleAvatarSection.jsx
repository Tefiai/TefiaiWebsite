import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

const copy = {
  en: { eyebrow: 'Style Avatar', title: 'A Digital Twin of Your Taste', sub: 'Body, colour, and lifestyle resolved into one living style profile — every recommendation flows from it.', cta: 'Build My Style Avatar' },
  es: { eyebrow: 'Avatar de Estilo', title: 'Un Gemelo Digital de Tu Gusto', sub: 'Cuerpo, color y estilo de vida en un solo perfil vivo — cada recomendación nace de él.', cta: 'Crear Mi Avatar' },
  pt: { eyebrow: 'Avatar de Estilo', title: 'Um Gêmeo Digital do Seu Gosto', sub: 'Corpo, cor e estilo de vida em um perfil vivo — cada recomendação nasce dele.', cta: 'Criar Meu Avatar' },
};

export default function StyleAvatarSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="style-avatar" className="bg-[#F4EFE8] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_520px] gap-12 lg:gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#A8874A]"><span className="w-6 h-px bg-[#A8874A]" />{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.1] text-[#211C18] mt-4">{t.title}</h2>
          <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-5 max-w-[440px]">{t.sub}</p>
          <div className="mt-8"><Btn to="/style-avatar">{t.cta}</Btn></div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[40px] pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 65% at 55% 40%, rgba(168,135,74,0.2), transparent 72%)', filter: 'blur(26px)' }} />
          <div className="relative rounded-[26px] overflow-hidden ring-1 ring-[#211C18]/10 border border-white/50 shadow-[0_50px_100px_-32px_rgba(33,28,24,0.5)]">
            <img src="/ui/look-1.jpg" alt="Style Avatar portrait" className="w-full h-auto" loading="lazy" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.28), transparent 55%)' }} />
          </div>
          <div className="absolute -bottom-4 left-5 flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-sm border border-[#211C18]/8 px-4 py-2 shadow-[0_14px_30px_-12px_rgba(33,28,24,0.4)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
            <span className="text-[10.5px] tracking-[0.16em] uppercase text-[#3a322a] font-medium">Style DNA · 92%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
