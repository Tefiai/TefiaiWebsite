import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { IMG } from '@/lib/v2assets';

const copy = {
  en: {
    eyebrow: 'The Technology',
    title: 'A studio analysis, in your pocket.',
    sub: 'Three AI engines working together — color science, style modeling, and virtual try-on — so every decision is backed by data.',
    colorTitle: 'Color Analysis',
    season: 'Warm Neutral',
    matchLabel: 'Your Color Match Score',
    bestColors: 'Best Colors',
    avoidColors: 'Colors To Avoid',
    paletteTitle: 'Your Palette',
    tryTitle: 'Try-On',
    tryItem: 'Tailored Wool Blazer',
    apply: 'Apply to Wardrobe',
  },
  es: {
    eyebrow: 'La Tecnología',
    title: 'Un análisis de estudio, en tu bolsillo.',
    sub: 'Tres motores de IA trabajando juntos — ciencia del color, modelado de estilo y prueba virtual — para que cada decisión tenga datos detrás.',
    colorTitle: 'Análisis de Color',
    season: 'Neutro Cálido',
    matchLabel: 'Tu Puntaje de Color',
    bestColors: 'Mejores Colores',
    avoidColors: 'Colores a Evitar',
    paletteTitle: 'Tu Paleta',
    tryTitle: 'Prueba',
    tryItem: 'Blazer de Lana',
    apply: 'Aplicar al Clóset',
  },
  pt: {
    eyebrow: 'A Tecnologia',
    title: 'Uma análise de estúdio, no seu bolso.',
    sub: 'Três motores de IA trabalhando juntos — ciência da cor, modelagem de estilo e prova virtual — para que cada decisão tenha dados por trás.',
    colorTitle: 'Análise de Cor',
    season: 'Neutro Quente',
    matchLabel: 'Sua Pontuação de Cor',
    bestColors: 'Melhores Cores',
    avoidColors: 'Cores a Evitar',
    paletteTitle: 'Sua Paleta',
    tryTitle: 'Prova',
    tryItem: 'Blazer de Lã',
    apply: 'Aplicar ao Guarda-Roupa',
  },
};

const ease = [0.16, 1, 0.3, 1];

function PhoneFrame({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease, delay }}
      className={`relative w-[230px] sm:w-[248px] rounded-[2.4rem] bg-[#0C0A07] p-2.5 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)] border border-white/8 ${className}`}
    >
      <div className="rounded-[2rem] overflow-hidden bg-[#F4EFE8] aspect-[9/19] relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#0C0A07] rounded-b-2xl z-20" />
        {children}
      </div>
    </motion.div>
  );
}

export default function PhoneShowcase() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  const best = ['#C9A98C', '#9C6F4E', '#D8C3A5', '#7B5E47', '#A8874A'];
  const avoid = ['#4A6FA5', '#C0426A', '#3FAE7A'];

  return (
    <section id="showcase" className="bg-[#F4EFE8] py-10 sm:py-16 px-4 sm:px-8">
      <div className="max-w-[1320px] mx-auto rounded-[2rem] sm:rounded-[2.6rem] bg-[#17140F] overflow-hidden relative">
        {/* glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(168,135,74,0.14), transparent 70%)' }} />

        <div className="relative px-6 sm:px-12 pt-14 pb-4 text-center max-w-2xl mx-auto">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#B89A6B]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.08] text-white mt-4">{t.title}</h2>
          <p className="text-white/55 text-[14px] sm:text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        <div className="relative flex justify-center items-end gap-5 sm:gap-7 px-4 pt-8 pb-16 flex-wrap">
          {/* Phone 1 — Color Analysis */}
          <PhoneFrame delay={0}>
            <div className="h-full flex flex-col">
              <div className="pt-7 px-4 pb-3">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#A8874A]">{t.colorTitle}</p>
              </div>
              <div className="px-4">
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img src={IMG.colorDraping} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="px-4 mt-3 flex items-center justify-between">
                <span className="font-serif text-[15px] text-[#211C18]">{t.season}</span>
                <div className="flex gap-1">
                  {best.slice(0, 4).map((c) => <span key={c} className="w-4 h-4 rounded-full" style={{ background: c }} />)}
                </div>
              </div>
              <div className="mx-4 mt-3 rounded-2xl bg-[#211C18] px-4 py-3 flex items-center justify-between">
                <span className="text-[10px] text-white/60 leading-tight max-w-[90px]">{t.matchLabel}</span>
                <span className="font-serif text-2xl text-[#E7D3CB]">92%</span>
              </div>
            </div>
          </PhoneFrame>

          {/* Phone 2 — Palette (raised center) */}
          <PhoneFrame delay={0.12} className="sm:-translate-y-8 z-10">
            <div className="h-full flex flex-col pt-7 px-4 pb-4">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#A8874A]">{t.paletteTitle}</p>
              <p className="text-[10px] tracking-[0.14em] uppercase text-[#8C7B6B] mt-4 mb-2">{t.bestColors}</p>
              <div className="grid grid-cols-5 gap-1.5">
                {best.map((c) => <span key={c} className="aspect-square rounded-lg" style={{ background: c }} />)}
              </div>
              <div className="grid grid-cols-5 gap-1.5 mt-1.5">
                {['#E8D9C4', '#B7906A', '#8A6A4C', '#6E5746', '#403228'].map((c) => <span key={c} className="aspect-square rounded-lg" style={{ background: c }} />)}
              </div>
              <p className="text-[10px] tracking-[0.14em] uppercase text-[#8C7B6B] mt-5 mb-2">{t.avoidColors}</p>
              <div className="flex gap-1.5">
                {avoid.map((c) => <span key={c} className="w-9 h-9 rounded-lg opacity-50" style={{ background: c }} />)}
              </div>
              <div className="mt-auto pt-4">
                <div className="rounded-xl overflow-hidden aspect-[3/2]">
                  <img src={IMG.paletteWinter} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </PhoneFrame>

          {/* Phone 3 — Try-On */}
          <PhoneFrame delay={0.24}>
            <div className="h-full flex flex-col">
              <div className="pt-7 px-4 pb-2">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#A8874A]">{t.tryTitle}</p>
              </div>
              <div className="px-4 flex-1">
                <div className="rounded-2xl overflow-hidden h-[58%]">
                  <img src={IMG.tryOn} alt="" className="w-full h-full object-cover" />
                </div>
                <p className="font-serif text-[14px] text-[#211C18] mt-3">{t.tryItem}</p>
                <div className="flex gap-2 mt-3">
                  {[IMG.capsule, IMG.streetFashion, IMG.coffeeOutfit].map((src, i) => (
                    <div key={i} className={`flex-1 rounded-lg overflow-hidden aspect-square border ${i === 0 ? 'border-[#A8874A]' : 'border-transparent'}`}>
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="mx-4 my-4 rounded-full bg-[#A8874A] text-center py-2.5">
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#17140F] font-semibold">{t.apply}</span>
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
