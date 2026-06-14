import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';
import { TRYON_LOOKS } from '@/lib/mockData';

const copy = {
  en: { eyebrow: 'Virtual Try-On', title: 'Show Me How I Would Look', sub: 'Realistic AI try-on that shows how outfits fit, flatter, and feel — before you wear them, buy them, or pack them.', cta: 'Try It Now' },
  es: { eyebrow: 'Prueba Virtual', title: 'Muéstrame Cómo Me Vería', sub: 'Prueba con IA realista que muestra cómo te quedan los looks — antes de usarlos, comprarlos o empacarlos.', cta: 'Probar Ahora' },
  pt: { eyebrow: 'Prova Virtual', title: 'Mostre Como Eu Ficaria', sub: 'Prova com IA realista que mostra como os looks vestem e favorecem — antes de usar, comprar ou fazer as malas.', cta: 'Experimentar' },
};

export default function ShowMeSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const [active, setActive] = useState(0);
  const looks = TRYON_LOOKS.slice(0, 4);
  const go = (d) => setActive((a) => (a + d + looks.length) % looks.length);

  return (
    <section id="try-on" className="bg-[#F4EFE8] px-4 sm:px-8 py-12 sm:py-16">
      <div className="max-w-[1320px] mx-auto rounded-[2rem] sm:rounded-[2.6rem] bg-[#17140F] overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 50% at 15% 10%, rgba(168,135,74,0.16), transparent 70%)' }} />
        <div className="relative grid lg:grid-cols-2 gap-10 items-center px-7 sm:px-14 py-14 sm:py-16">
          {/* text */}
          <div>
            <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#B89A6B]"><span className="w-6 h-px bg-[#B89A6B]" />{t.eyebrow}</span>
            <h2 className="font-serif text-[2.2rem] sm:text-[3rem] leading-[1.08] text-white mt-5">{t.title}</h2>
            <p className="text-white/55 text-[15px] leading-[1.7] mt-5 max-w-[420px]">{t.sub}</p>
            <div className="mt-8 flex items-center gap-4">
              <Btn variant="gold" to="/virtual-try-on">{t.cta}</Btn>
              <div className="flex items-center gap-2">
                <button onClick={() => go(-1)} className="w-10 h-10 rounded-full border border-white/20 text-white/70 grid place-items-center hover:bg-white/10"><ChevronLeft size={16} /></button>
                <button onClick={() => go(1)} className="w-10 h-10 rounded-full border border-white/20 text-white/70 grid place-items-center hover:bg-white/10"><ChevronRight size={16} /></button>
              </div>
            </div>
          </div>

          {/* carousel */}
          <div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-[420px] mx-auto">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={looks[active].img}
                  alt={looks[active].name}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              </AnimatePresence>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(12,9,6,0.7), transparent 50%)' }} />
              <div className="absolute bottom-5 left-5">
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#B89A6B]">Look {String(active + 1).padStart(2, '0')}</span>
                <p className="font-serif text-xl text-white">{looks[active].name}</p>
              </div>
            </div>
            <div className="flex justify-center gap-2.5 mt-5">
              {looks.map((l, i) => (
                <button key={i} onClick={() => setActive(i)} className={`rounded-xl overflow-hidden w-14 h-16 border-2 transition-all ${i === active ? 'border-[#A8874A]' : 'border-transparent opacity-50 hover:opacity-90'}`}>
                  <img src={l.img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
