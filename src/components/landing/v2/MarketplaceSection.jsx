import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Reveal, Btn } from './ui';
import { MARKET_PRODUCTS } from '@/lib/mockData';
import { ShoppingBag } from 'lucide-react';

// Real retail partners — each opens the brand's actual store in a new tab.
const BRAND_PARTNERS = [
  { name: 'The Row', url: 'https://www.therow.com' },
  { name: 'Totême', url: 'https://toteme-studio.com' },
  { name: 'COS', url: 'https://www.cos.com' },
  { name: 'Khaite', url: 'https://khaite.com' },
  { name: 'Max Mara', url: 'https://www.maxmara.com' },
  { name: 'Sézane', url: 'https://www.sezane.com' },
  { name: 'Arket', url: 'https://www.arket.com' },
];

const copy = {
  en: { eyebrow: 'Shopping Intelligence', title: 'A Marketplace That Knows What Fits You', sub: 'Shop pieces matched to your colors, body, and style — and only the ones that genuinely complete your wardrobe.', cta: 'Shop My Matches', partners: 'In partnership with' },
  es: { eyebrow: 'Inteligencia de Compras', title: 'Un Marketplace Que Sabe Qué Te Queda', sub: 'Compra prendas según tus colores, cuerpo y estilo — solo las que realmente completan tu guardarropa.', cta: 'Ver Mis Coincidencias', partners: 'En alianza con' },
  pt: { eyebrow: 'Inteligência de Compras', title: 'Um Marketplace Que Sabe o Que Combina', sub: 'Compre peças combinadas com suas cores, corpo e estilo — só as que realmente completam seu guarda-roupa.', cta: 'Ver Minhas Combinações', partners: 'Em parceria com' },
};

export default function MarketplaceSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();
  const products = MARKET_PRODUCTS.slice(0, 4);

  return (
    <section id="marketplace" className="bg-[#EDE6DB] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#A8874A]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#211C18] mt-4">{t.title}</h2>
          <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
          {/* real brand-partner row — opens each brand's actual store */}
          <p className="mt-8 text-[10px] tracking-[0.24em] uppercase text-[#A8874A]">{t.partners}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {BRAND_PARTNERS.map((b) => (
              <a key={b.name} href={b.url} target="_blank" rel="noopener noreferrer"
                 className="font-serif italic text-[16px] text-[#8C7B6B] tracking-wide hover:text-[#211C18] transition-colors duration-200">
                {b.name}
              </a>
            ))}
          </div>
        </div>

        {/* Shopping intelligence, in real life — official editorial with the Trend Match card */}
        <div className="mt-12 rounded-[26px] overflow-hidden border border-[#2A2420]/8 shadow-[0_40px_80px_-36px_rgba(33,28,24,0.35)]">
          <img src="/ui/trend-match.jpg" alt="Trend Match — 91% you · missing piece: leather bag · shop the gap" className="w-full h-auto" loading="lazy" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <div onClick={() => navigate('/marketplace')} className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 right-3 bg-[#211C18]/85 backdrop-blur-md rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#E7D3CB]">{p.match}%</span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-[#8C7B6B]">{p.brand}</p>
                  <h3 className="font-serif text-[1.1rem] text-[#211C18] mt-1 leading-tight">{p.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-serif text-[1.15rem] text-[#211C18]">{p.price}</span>
                    <ShoppingBag size={15} className="text-[#A8874A]" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center"><Btn to="/marketplace">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
