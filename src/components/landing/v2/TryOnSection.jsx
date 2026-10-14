import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

// A few people, a few outfits — enough to show the idea, not overwhelm.
const LOOKS = ['/ui/look-1.jpg', '/ui/look-4.jpg', '/ui/look-6.jpg'];

const copy = {
  en: { eyebrow: 'Virtual Try-On', title: 'See Every Look On Someone Real', sub: 'Try a piece on before you ever commit — and see how it actually moves.', cta: 'Try It On Me', chip: 'Rendered on-body' },
  es: { eyebrow: 'Prueba Virtual', title: 'Ve Cada Look En Alguien Real', sub: 'Prueba una prenda antes de decidir — y mira cómo se mueve de verdad.', cta: 'Probármelo', chip: 'En el cuerpo' },
  pt: { eyebrow: 'Prova Virtual', title: 'Veja Cada Look Em Alguém Real', sub: 'Experimente uma peça antes de decidir — e veja como ela realmente cai.', cta: 'Provar Em Mim', chip: 'No corpo' },
};

export default function TryOnSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="virtual-try-on" className="bg-[#F7F3EC] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[600px_1fr] gap-12 lg:gap-16 items-center">
        {/* Side video — the same hero background clip, in the house frame */}
        <div className="relative">
          <div className="relative rounded-[6px] overflow-hidden ring-1 ring-[#0E0E0E]/10 border border-white/50 shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]" style={{ aspectRatio: '864 / 496' }}>
            <video src="/video/hero-bg.mp4" autoPlay muted loop playsInline className="w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(18,18,17,0.16), transparent 52%)' }} />
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#0E0E0E]/80 backdrop-blur-sm rounded-full px-3 py-1.5">
              <Sparkles size={11} className="text-[#DDD6CB]" />
              <span className="text-[9px] tracking-[0.16em] uppercase text-[#E6E0D7]">{t.chip}</span>
            </span>
          </div>
        </div>

        {/* Copy + a slim row of three real people */}
        <div>
          <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#6E6457]" />{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.1] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5 max-w-[440px]">{t.sub}</p>

          <div className="mt-8 flex gap-3">
            {LOOKS.map((src, i) => (
              <div key={i} className="w-[92px] h-[116px] rounded-[4px] overflow-hidden border border-[#1A1918]/8 shadow-[0_16px_34px_-20px_rgba(14,14,14,0.4)]">
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
              </div>
            ))}
          </div>

          <div className="mt-8"><Btn to="/virtual-try-on">{t.cta}</Btn></div>
        </div>
      </div>
    </section>
  );
}
