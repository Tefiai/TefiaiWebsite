import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, Btn } from './ui';

// Different people, different outfits — HD editorial (b-series originals, attention crops).
const LOOKS = [
  { img: '/ui/look-1.jpg', name: 'The Power Suit',    who: 'Camel tailoring' },
  { img: '/ui/look-2.jpg', name: 'Off-Duty Denim',    who: 'Weekend edit' },
  { img: '/ui/look-3.jpg', name: 'Morning Getting-Dressed', who: 'Everyday ease' },
  { img: '/ui/look-4.jpg', name: 'Street Layering',   who: 'City in motion' },
  { img: '/ui/look-5.jpg', name: 'Coffee & Closet',   who: 'Soft neutrals' },
  { img: '/ui/look-6.jpg', name: 'Autumn Palette',    who: 'Warm-season colour' },
];

const copy = {
  en: { eyebrow: 'Virtual Try-On', title: 'See Every Look On Someone Real', sub: 'Different bodies, different outfits, same intelligence. Try a piece on before you ever commit — and see how it actually moves.', cta: 'Try It On Me', chip: 'Rendered on-body' },
  es: { eyebrow: 'Prueba Virtual', title: 'Ve Cada Look En Alguien Real', sub: 'Cuerpos distintos, outfits distintos, la misma inteligencia. Prueba una prenda antes de decidir — y mira cómo se mueve de verdad.', cta: 'Probármelo', chip: 'Renderizado en el cuerpo' },
  pt: { eyebrow: 'Prova Virtual', title: 'Veja Cada Look Em Alguém Real', sub: 'Corpos diferentes, looks diferentes, a mesma inteligência. Experimente uma peça antes de decidir — e veja como ela realmente cai.', cta: 'Provar Em Mim', chip: 'Renderizado no corpo' },
};

export default function TryOnSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="virtual-try-on" className="bg-[#F4EFE8] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#A8874A]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#211C18] mt-4">{t.title}</h2>
          <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mt-14">
          {LOOKS.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.06}>
              <div className="group relative rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img src={l.img} alt={l.name} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.72), transparent 52%)' }} />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[9.5px] tracking-[0.12em] uppercase font-semibold text-[#211C18]">
                    <Sparkles size={11} className="text-[#A8874A]" /> {t.chip}
                  </span>
                  <div className="absolute bottom-0 inset-x-0 p-4">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#E8D4A8]">{l.who}</p>
                    <h3 className="font-serif text-[1.2rem] text-white leading-tight mt-0.5">{l.name}</h3>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center"><Btn to="/virtual-try-on">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
