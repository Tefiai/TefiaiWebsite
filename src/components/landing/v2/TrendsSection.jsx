import React, { useState } from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, Btn } from './ui';

// Real FW26 trend intelligence — sliced from the six-trend board.
const TRENDS = [
  { img: '/ui/trend-power.jpg',   name: 'Power Shoulder',  cat: 'Tailoring',  group: 'Silhouette', rising: '+34%' },
  { img: '/ui/trend-wideleg.jpg', name: 'Wide Leg',        cat: 'Silhouette', group: 'Silhouette', rising: '+28%' },
  { img: '/ui/trend-brown.jpg',   name: 'Chocolate Brown', cat: 'Colour',     group: 'Colour',     rising: '+41%' },
  { img: '/ui/trend-sheer.jpg',   name: 'Sheer Layers',    cat: 'Evening',    group: 'Details',    rising: '+19%' },
  { img: '/ui/trend-ballet.jpg',  name: 'Ballet Flat',     cat: 'Footwear',   group: 'Details',    rising: '+23%' },
  { img: '/ui/trend-gold.jpg',    name: 'Minimal Gold',    cat: 'Jewellery',  group: 'Details',    rising: '+17%' },
];
const FILTERS = ['All', 'Silhouette', 'Colour', 'Details'];

const copy = {
  en: { eyebrow: 'Trend Intelligence', title: 'What’s Rising — Filtered to What Suits You', sub: 'Live runway and street signals, matched against your palette and body.', cta: 'See All Trends' },
  es: { eyebrow: 'Inteligencia de Tendencias', title: 'Lo Que Sube — Filtrado a Lo Que Te Favorece', sub: 'Señales en vivo de pasarela y calle, cruzadas con tu paleta y cuerpo.', cta: 'Ver Todas las Tendencias' },
  pt: { eyebrow: 'Inteligência de Tendências', title: 'O Que Está em Alta — Filtrado ao Que Combina', sub: 'Sinais ao vivo de passarela e rua, cruzados com sua paleta e corpo.', cta: 'Ver Todas as Tendências' },
};

export default function TrendsSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();
  const [f, setF] = useState('All');
  const shown = f === 'All' ? TRENDS : TRENDS.filter((x) => x.group === f);

  return (
    <section id="trends" className="relative bg-[#17140F] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 80% 12%, rgba(168,135,74,0.16), transparent 70%)' }} />
      <div className="relative max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#B89A6B]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-white mt-4">{t.title}</h2>
          <p className="text-white/55 text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        {/* interactive filter tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {FILTERS.map((x) => (
            <button key={x} onClick={() => setF(x)}
              className={`text-[12px] px-4 py-2 rounded-full border transition-all duration-200 ${f === x ? 'bg-[#E8D4A8] text-[#17140F] border-[#E8D4A8] font-semibold' : 'border-white/15 text-white/70 hover:border-white/40'}`}>
              {x}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {shown.map((tr, i) => (
            <Reveal key={tr.name} delay={i * 0.05}>
              <div onClick={() => navigate('/trends')} className="group cursor-pointer rounded-3xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-[#A8874A]/40 hover:-translate-y-1.5 transition-all duration-300">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img src={tr.img} alt={tr.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.85), transparent 55%)' }} />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#A8874A]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-[#17140F]">
                    <TrendingUp size={11} /> {tr.rising}
                  </span>
                  <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-[#E8D4A8]">{tr.cat}</p>
                      <h3 className="font-serif text-[1.3rem] text-white leading-tight mt-0.5">{tr.name}</h3>
                    </div>
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center"><Btn to="/trends" variant="gold">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
