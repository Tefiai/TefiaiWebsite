import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, TextLink } from './ui';

// 05 — Shopping: pieces from the brands you love, scored against your profile.
// Product photography = /ui/product-*.jpg (640×800, shown ≤ 320px wide, so crisp on retina).
export const PIECES = [
  { img: '/ui/product-trouser.jpg', brand: 'Massimo Dutti', price: '$149', match: 96, key: 'trouser' },
  { img: '/ui/product-shirt.jpg', brand: 'Zara', price: '$59.90', match: 94, key: 'shirt' },
  { img: '/ui/product-coat.jpg', brand: 'Mango', price: '$239.99', match: 92, key: 'coat' },
  { img: '/ui/product-dress.jpg', brand: '& Other Stories', price: '$179', match: 89, key: 'dress' },
];

const copy = {
  en: {
    eyebrow: 'Shopping', title: 'Shop only what completes you.',
    sub: 'Tefi scores every piece from the brands you love against your colors, your shape and the closet you already own — then shows you the few worth buying.',
    cta: 'Shop my matches', match: 'match', gaps: 'Three pieces unlock 35 new outfits from your closet.',
    items: {
      trouser: ['Pleated wide-leg trouser', 'Completes 14 outfits'],
      shirt: ['Satin poplin shirt', 'In your Soft Autumn palette'],
      coat: ['Long wool-blend coat', 'Your missing outer layer'],
      dress: ['Draped jersey dress', 'Fills your evening gap'],
    },
  },
  es: {
    eyebrow: 'Compras', title: 'Compra solo lo que te completa.',
    sub: 'Tefi evalúa cada prenda de tus marcas favoritas según tus colores, tu silueta y el clóset que ya tienes — y te muestra las pocas que vale la pena comprar.',
    cta: 'Ver mis coincidencias', match: 'afinidad', gaps: 'Tres prendas desbloquean 35 outfits nuevos con tu clóset.',
    items: {
      trouser: ['Pantalón ancho con pinzas', 'Completa 14 outfits'],
      shirt: ['Camisa de popelina satinada', 'En tu paleta Otoño Suave'],
      coat: ['Abrigo largo de lana', 'La capa que te faltaba'],
      dress: ['Vestido drapeado de punto', 'Resuelve tus noches'],
    },
  },
  pt: {
    eyebrow: 'Compras', title: 'Compre só o que completa você.',
    sub: 'A Tefi avalia cada peça das marcas que você ama segundo suas cores, sua silhueta e o closet que você já tem — e mostra as poucas que valem a compra.',
    cta: 'Ver minhas combinações', match: 'afinidade', gaps: 'Três peças liberam 35 looks novos com o seu closet.',
    items: {
      trouser: ['Calça ampla com pregas', 'Completa 14 looks'],
      shirt: ['Camisa de popeline acetinada', 'Na sua paleta Outono Suave'],
      coat: ['Casaco longo de lã', 'A camada que faltava'],
      dress: ['Vestido drapeado de malha', 'Resolve suas noites'],
    },
  },
};

// One product, editorially: photo, brand in capitals, match, name, why, price.
export function PieceFigure({ img, brand, name, why, price, match, matchLabel = 'match', dark = false }) {
  return (
    <figure className="group">
      <div className={`relative aspect-[4/5] overflow-hidden ${dark ? 'bg-[#161514]' : 'bg-[#E6E0D7]'}`}>
        <img src={img} alt={`${brand} — ${name}`} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
      </div>
      <figcaption className="mt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className={`text-[9.5px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.24em] uppercase truncate ${dark ? 'text-[#F7F3EC]' : 'text-[#0E0E0E]'}`}>{brand}</p>
          <p className={`text-[10px] tracking-[0.18em] uppercase whitespace-nowrap ${dark ? 'text-[#DDD6CB]' : 'text-[#6E6457]'}`}>{match}%<span className="hidden sm:inline"> {matchLabel}</span></p>
        </div>
        <p className={`font-serif text-[1.15rem] sm:text-[1.25rem] leading-snug mt-1.5 ${dark ? 'text-[#F7F3EC]' : 'text-[#0E0E0E]'}`}>{name}</p>
        <div className={`mt-2 flex items-baseline justify-between gap-3 border-t pt-2.5 ${dark ? 'border-[#F7F3EC]/10' : 'border-[#0E0E0E]/10'}`}>
          <p className={`text-[12px] leading-snug ${dark ? 'text-[#F7F3EC]/50' : 'text-[#807A71]'}`}>{why}</p>
          <p className={`text-[13px] whitespace-nowrap ${dark ? 'text-[#F7F3EC]' : 'text-[#0E0E0E]'}`}>{price}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function ShopSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="shopping" className="bg-[#EFEAE2] py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[620px]">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">
              <span className="text-[#0E0E0E]">05</span><span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}
            </p>
            <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{t.title}</h2>
            <p className="text-[#5E5A54] text-[15px] leading-[1.75] mt-6 max-w-[520px]">{t.sub}</p>
          </div>
          <TextLink to="/marketplace" className="self-start lg:self-auto shrink-0">{t.cta}</TextLink>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {PIECES.map((p, i) => {
            const [name, why] = t.items[p.key];
            return (
              <Reveal key={p.key} delay={i * 0.06}>
                <PieceFigure img={p.img} brand={p.brand} name={name} why={why} price={p.price} match={p.match} matchLabel={t.match} />
              </Reveal>
            );
          })}
        </div>

        <p className="mt-12 font-serif italic font-normal text-[1.2rem] text-[#2E2D2A] text-center text-balance">{t.gaps}</p>
      </div>
    </section>
  );
}
