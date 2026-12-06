import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, TextLink, Caption } from './ui';
import LazyVideo from './LazyVideo';

const copy = {
  en: {
    eyebrow: 'Color Analysis', title: 'Your colors, decoded.', sub: 'Your skin tone, undertone, and contrast — decoded into the exact palette that makes you look naturally elevated. No more guessing in the fitting room.',
    season: 'Your season', seasonV: 'Soft Autumn', tone: 'Warm · Medium contrast', best: 'Your best colors', cta: 'Discover my colors', caption: 'Your palette, read from your skin',
  },
  es: {
    eyebrow: 'Análisis de Color', title: 'Tus colores, descifrados.', sub: 'Tu tono de piel, subtono y contraste — decodificados en la paleta exacta que te hace ver naturalmente elevada. Se acabó adivinar en el probador.',
    season: 'Tu estación', seasonV: 'Otoño Suave', tone: 'Cálido · Contraste medio', best: 'Tus mejores colores', cta: 'Descubrir mis colores', caption: 'Tu paleta, leída en tu piel',
  },
  pt: {
    eyebrow: 'Análise de Cor', title: 'Suas cores, decifradas.', sub: 'Seu tom de pele, subtom e contraste — decodificados na paleta exata que faz você parecer naturalmente elevada. Chega de adivinhar no provador.',
    season: 'Sua estação', seasonV: 'Outono Suave', tone: 'Quente · Contraste médio', best: 'Suas melhores cores', cta: 'Descobrir minhas cores', caption: 'Sua paleta, lida na sua pele',
  },
};

const BEST = ['#E4D2BE', '#CBB08A', '#B8946A', '#9A7748', '#7A5C34', '#D9C7BE', '#B49C92', '#4A5A44'];

export default function ColorAnalysisSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="color" className="bg-[#F8F3EA] py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* film — desktop: left for rhythm. phones: below the text so two films never stack */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative rounded-[2px] overflow-hidden bg-[#E6E0D7]" style={{ aspectRatio: '864 / 424' }}>
            <LazyVideo src="/video/color-analysis-v4.mp4" poster="/video/poster-color-analysis-v4.jpg" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <Caption n="Fig. 03">{t.caption}</Caption>
        </Reveal>

        {/* copy + palette */}
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">
            <span className="text-[#0E0E0E]">03</span><span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}
          </p>
          <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.75] mt-6 max-w-[460px]">{t.sub}</p>

          <div className="mt-9 max-w-[440px] border-y border-[#0E0E0E]/12 py-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#807A71]">{t.season}</p>
                <p className="font-serif text-[1.7rem] text-[#0E0E0E] leading-tight mt-1">{t.seasonV}</p>
              </div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6457] pb-1.5">{t.tone}</span>
            </div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#807A71] mt-6 mb-3">{t.best}</p>
            <div className="flex flex-wrap gap-2.5">
              {BEST.map((c, i) => <span key={i} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full ring-1 ring-[#0E0E0E]/[0.06]" style={{ background: c }} />)}
            </div>
          </div>

          <div className="mt-9"><TextLink to="/color-analysis">{t.cta}</TextLink></div>
        </Reveal>
      </div>
    </section>
  );
}
