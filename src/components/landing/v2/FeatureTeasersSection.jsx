import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { Reveal } from './ui';

const copy = {
  en: {
    eyebrow: 'And that is only the beginning', title: 'One Profile. Every Decision Handled.',
    cards: [
      { img: '/ui/teaser-avatar.jpg', title: 'Style Avatar', desc: 'Your digital style identity — taste, body, lifestyle.', to: '/style-avatar' },
      { img: '/ui/teaser-tryon.jpg', title: 'Virtual Try-On', desc: 'See every look on you before you commit.', to: '/virtual-try-on' },
      { img: '/ui/teaser-trends.jpg', title: 'Trend Forecast', desc: 'What is rising — filtered to what suits you.', to: '/trends' },
      { img: '/ui/teaser-market.jpg', title: 'Marketplace', desc: 'Shop only what completes your wardrobe.', to: '/marketplace' },
    ],
  },
  es: {
    eyebrow: 'Y esto es solo el comienzo', title: 'Un Perfil. Cada Decisión Resuelta.',
    cards: [
      { img: '/ui/teaser-avatar.jpg', title: 'Avatar de Estilo', desc: 'Tu identidad de estilo digital — gusto, cuerpo, vida.', to: '/style-avatar' },
      { img: '/ui/teaser-tryon.jpg', title: 'Prueba Virtual', desc: 'Ve cada look en ti antes de decidir.', to: '/virtual-try-on' },
      { img: '/ui/teaser-trends.jpg', title: 'Tendencias', desc: 'Lo que sube — filtrado a lo que te favorece.', to: '/trends' },
      { img: '/ui/teaser-market.jpg', title: 'Marketplace', desc: 'Compra solo lo que completa tu guardarropa.', to: '/marketplace' },
    ],
  },
  pt: {
    eyebrow: 'E isso é só o começo', title: 'Um Perfil. Toda Decisão Resolvida.',
    cards: [
      { img: '/ui/teaser-avatar.jpg', title: 'Avatar de Estilo', desc: 'Sua identidade de estilo digital — gosto, corpo, vida.', to: '/style-avatar' },
      { img: '/ui/teaser-tryon.jpg', title: 'Prova Virtual', desc: 'Veja cada look em você antes de decidir.', to: '/virtual-try-on' },
      { img: '/ui/teaser-trends.jpg', title: 'Tendências', desc: 'O que está em alta — filtrado ao que combina com você.', to: '/trends' },
      { img: '/ui/teaser-market.jpg', title: 'Marketplace', desc: 'Compre só o que completa seu guarda-roupa.', to: '/marketplace' },
    ],
  },
};

export default function FeatureTeasersSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();

  return (
    <section id="features" className="bg-[#FFFFFF] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#6E6457]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#0E0E0E] mt-4">{t.title}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {t.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <div onClick={() => navigate(c.to)} className="group cursor-pointer rounded-[6px] overflow-hidden bg-white border border-[#1A1918]/6 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={c.img} alt={c.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3.5 right-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-white/85 text-[#0E0E0E] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[1.15rem] text-[#0E0E0E] leading-tight">{c.title}</h3>
                  <p className="text-[12.5px] text-[#5E5A54] leading-[1.6] mt-1.5">{c.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
