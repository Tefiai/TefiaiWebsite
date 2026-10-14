import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, Btn } from './ui';

const copy = {
  en: {
    eyebrow: 'Color Science', title: 'AI Color Analysis', sub: 'Your skin tone, undertone, and contrast — decoded into the exact palette that makes you look naturally elevated. No more guessing in the fitting room.',
    season: 'Your season', seasonV: 'Soft Autumn', tone: 'Warm · Medium contrast', best: 'Your best colors', cta: 'Discover My Colors',
  },
  es: {
    eyebrow: 'Ciencia del Color', title: 'Análisis de Color con IA', sub: 'Tu tono de piel, subtono y contraste — decodificados en la paleta exacta que te hace ver naturalmente elevada. Se acabó adivinar en el probador.',
    season: 'Tu estación', seasonV: 'Otoño Suave', tone: 'Cálido · Contraste medio', best: 'Tus mejores colores', cta: 'Descubrir Mis Colores',
  },
  pt: {
    eyebrow: 'Ciência da Cor', title: 'Análise de Cor com IA', sub: 'Seu tom de pele, subtom e contraste — decodificados na paleta exata que faz você parecer naturalmente elevada. Chega de adivinhar no provador.',
    season: 'Sua estação', seasonV: 'Outono Suave', tone: 'Quente · Contraste médio', best: 'Suas melhores cores', cta: 'Descobrir Minhas Cores',
  },
};

const BEST = ['#E4D2BE', '#CBB08A', '#B8946A', '#9A7748', '#7A5C34', '#D9C7BE', '#B49C92', '#4A5A44'];

export default function ColorAnalysisSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="color" className="bg-[#EFEAE2] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* video — desktop: left for rhythm. mobile: drops below the text (order) so two videos never stack together */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="relative rounded-[6px] overflow-hidden ring-1 ring-[#0E0E0E]/10 border border-white/50 shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]" style={{ aspectRatio: '864 / 424' }}>
              <video src="/video/color-analysis-v3.mp4" autoPlay muted loop playsInline preload="none" className="w-full h-full object-cover" />
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(18,18,17,0.16), transparent 52%)' }} />
              <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#0E0E0E]/80 backdrop-blur-sm rounded-full px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A89784]" />
                <span className="text-[9px] tracking-[0.16em] uppercase text-[#E6E0D7]">{t.eyebrow}</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* copy + palette */}
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#6E6457]" />{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.1] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5 max-w-[460px]">{t.sub}</p>

          <div className="mt-7 rounded-[4px] bg-white/70 border border-black/5 px-5 py-4 max-w-[420px]">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#807A71]">{t.season}</p>
                <p className="font-serif text-[1.5rem] text-[#0E0E0E] leading-tight">{t.seasonV}</p>
              </div>
              <span className="text-[10px] tracking-[0.14em] uppercase text-[#6E6457]">{t.tone}</span>
            </div>
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#807A71] mt-4 mb-2">{t.best}</p>
            <div className="grid grid-cols-8 gap-1.5">
              {BEST.map((c, i) => <span key={i} className="aspect-square rounded-md border border-black/5" style={{ background: c }} />)}
            </div>
          </div>

          <div className="mt-8"><Btn to="/color-analysis">{t.cta}</Btn></div>
        </Reveal>
      </div>
    </section>
  );
}
