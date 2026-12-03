import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, TextLink } from './ui';

// 06 — Trends: the season's pieces, scored for you. Product shots on black (/ui/trend-*-c.jpg,
// edges trimmed of the board's slice lines), shown ≤ 210px wide so they stay crisp.
const TREND_TILES = [
  { img: '/ui/trend-power-c.jpg', key: 'tailoring', match: 92 },
  { img: '/ui/trend-wideleg-c.jpg', key: 'wideleg', match: 90 },
  { img: '/ui/trend-brown-c.jpg', key: 'mocha', match: 88 },
  { img: '/ui/trend-sheer-c.jpg', key: 'sheer', match: 84 },
  { img: '/ui/trend-ballet-c.jpg', key: 'ballet', match: 81 },
  { img: '/ui/trend-gold-c.jpg', key: 'gold', match: 79 },
];

const copy = {
  en: {
    eyebrow: 'Trends', title: 'The season, filtered through you.',
    sub: 'Tefi reads the runways, the street and the stores — then keeps only what suits your palette, your shape and the closet you already own.',
    cta: 'See my trend forecast', forYou: 'for you', rising: 'Rising',
    out: 'Filtered out for you this season', outList: 'Neon streetwear · Harsh metallics · Oversized shapes',
    names: { tailoring: 'Soft power tailoring', wideleg: 'The wide-leg trouser', mocha: 'Mocha mousse', sheer: 'Sheer layers', ballet: 'Ballet flats', gold: 'Sculptural gold' },
  },
  es: {
    eyebrow: 'Tendencias', title: 'La temporada, filtrada para ti.',
    sub: 'Tefi lee las pasarelas, la calle y las tiendas — y se queda solo con lo que favorece tu paleta, tu silueta y el clóset que ya tienes.',
    cta: 'Ver mi pronóstico', forYou: 'para ti', rising: 'En alza',
    out: 'Filtrado para ti esta temporada', outList: 'Streetwear neón · Metálicos duros · Siluetas oversize',
    names: { tailoring: 'Sastrería suave', wideleg: 'El pantalón ancho', mocha: 'Mocha mousse', sheer: 'Capas translúcidas', ballet: 'Bailarinas', gold: 'Oro escultural' },
  },
  pt: {
    eyebrow: 'Tendências', title: 'A estação, filtrada para você.',
    sub: 'A Tefi lê as passarelas, a rua e as lojas — e fica só com o que valoriza sua paleta, sua silhueta e o closet que você já tem.',
    cta: 'Ver minha previsão', forYou: 'para você', rising: 'Em alta',
    out: 'Filtrado para você nesta estação', outList: 'Streetwear neon · Metálicos duros · Formas oversized',
    names: { tailoring: 'Alfaiataria suave', wideleg: 'A calça ampla', mocha: 'Mocha mousse', sheer: 'Camadas translúcidas', ballet: 'Sapatilhas', gold: 'Ouro escultural' },
  },
};

export default function TrendsHomeSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="trends" className="bg-[#0E0E0E] py-24 sm:py-32">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-[640px]">
          <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#B5AC9F]">
            <span className="text-[#FFFFFF]/80">06</span><span className="w-6 h-px bg-[#B5AC9F]/50" />{t.eyebrow}
          </p>
          <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#FFFFFF] mt-6 text-balance">{t.title}</h2>
          <p className="text-[#FFFFFF]/60 text-[15px] leading-[1.75] mt-6 max-w-[520px]">{t.sub}</p>
        </div>
        <TextLink to="/trends" light className="self-start lg:self-auto shrink-0">{t.cta}</TextLink>
      </div>

      {/* desktop: six across · phones: a swipeable rail */}
      <div className="mt-14 max-w-[1320px] mx-auto">
        <div className="flex lg:grid lg:grid-cols-6 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-6 sm:scroll-px-10 px-6 sm:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TREND_TILES.map((x, i) => (
            <Reveal key={x.key} delay={i * 0.05} className="shrink-0 w-[40%] sm:w-[30%] lg:w-auto snap-start">
              <figure className="group">
                <div className="relative aspect-[3/5] overflow-hidden bg-[#161514]">
                  <img src={x.img} alt={t.names[x.key]} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
                </div>
                <figcaption className="mt-4">
                  <p className="font-serif text-[1.1rem] leading-snug text-[#FFFFFF]">{t.names[x.key]}</p>
                  <p className="mt-1.5 flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] uppercase">
                    <span className="text-[#DDD6CB]">{x.match}% {t.forYou}</span>
                    <span className="inline-flex items-center gap-1 text-[#FFFFFF]/40">{t.rising}<ArrowUpRight size={11} strokeWidth={1.5} /></span>
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="mt-14 border-t border-[#FFFFFF]/10 pt-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#FFFFFF]/40 shrink-0">{t.out}</p>
          <p className="text-[13px] text-[#FFFFFF]/55 line-through decoration-[#FFFFFF]/25">{t.outList}</p>
        </div>
      </div>
    </section>
  );
}
