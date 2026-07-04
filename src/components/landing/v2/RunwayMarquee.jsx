import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

/*
 * RunwayMarquee — the site's signature living moment: two counter-drifting
 * editorial film strips of brand models, like a runway that never stops.
 * CSS keyframe marquee (screenshot-safe); hover pauses the row and lifts
 * the look. Tiles come from public/models (m12 is a legend tile — excluded).
 */

// m11 is the hero portrait (kept exclusive to the hero to avoid an obvious
// repeat right below it); every other tile appears exactly once here.
const ROW_A = ['m13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm21', 'm22', 'm23', 'm24'];
const ROW_B = ['m25', 'm26', 'm27', 'm28', 'm31', 'm32', 'm33', 'm34', 'm35', 'm36', 'm37', 'm38'];

const SEASONS = ['Soft Autumn', 'True Winter', 'Warm Spring', 'Cool Summer', 'Deep Winter', 'Light Spring'];

const copy = {
  en: { eyebrow: 'The Runway Never Stops', t1: 'Every face.', t2: 'Every palette.', sub: 'AgentTefi reads skin tone, contrast, and style identity across every kind of beauty — and dresses each one perfectly.' },
  es: { eyebrow: 'La Pasarela No Se Detiene', t1: 'Cada rostro.', t2: 'Cada paleta.', sub: 'AgentTefi lee el tono de piel, el contraste y la identidad de estilo en todo tipo de belleza — y viste a cada una perfectamente.' },
  pt: { eyebrow: 'A Passarela Não Para', t1: 'Cada rosto.', t2: 'Cada paleta.', sub: 'A AgentTefi lê o tom de pele, o contraste e a identidade de estilo em todo tipo de beleza — e veste cada uma perfeitamente.' },
};

function Tile({ id, index }) {
  return (
    <figure className="group/tile relative flex-shrink-0 w-[180px] sm:w-[210px] aspect-[3/4] rounded-2xl overflow-hidden bg-[#E9E2D6]">
      <img
        src={`/models/${id}.jpg`}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/tile:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17140F]/55 via-transparent to-transparent opacity-0 group-hover/tile:opacity-100 transition-opacity duration-500" />
      <figcaption className="absolute bottom-3 left-3.5 right-3 opacity-0 translate-y-1.5 group-hover/tile:opacity-100 group-hover/tile:translate-y-0 transition-all duration-500">
        <p className="text-[9px] tracking-[0.3em] uppercase text-[#E7D3CB]">Look {String(index + 1).padStart(2, '0')}</p>
        <p className="text-[11px] text-white/90 font-medium mt-0.5">{SEASONS[index % SEASONS.length]}</p>
      </figcaption>
      <div className="absolute inset-0 rounded-2xl ring-0 ring-[#A8874A]/0 group-hover/tile:ring-2 group-hover/tile:ring-[#A8874A]/70 transition-all duration-500 pointer-events-none" />
    </figure>
  );
}

function Row({ ids, dir }) {
  const doubled = [...ids, ...ids];
  return (
    <div className="marquee-row relative overflow-hidden">
      <div className={`flex gap-4 sm:gap-5 w-max ${dir === 'l' ? 'animate-marquee-l' : 'animate-marquee-r'}`}>
        {doubled.map((id, i) => <Tile key={`${id}-${i}`} id={id} index={i % ids.length} />)}
      </div>
    </div>
  );
}

export default function RunwayMarquee() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section className="relative bg-[#F4EFE8] py-16 sm:py-20 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#A8874A]" />
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#A8874A] font-medium">{t.eyebrow}</span>
            </div>
            <h2 className="font-serif text-[2rem] sm:text-[2.6rem] leading-[1.06] text-[#211C18]">
              {t.t1} <span className="italic text-gold-sweep">{t.t2}</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[13.5px] leading-[1.75] text-[#5A5249]">{t.sub}</p>
        </motion.div>
      </div>

      {/* edge fades so the strips dissolve into the canvas */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #F4EFE8, transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #F4EFE8, transparent)' }} />
        <div className="space-y-4 sm:space-y-5">
          <Row ids={ROW_A} dir="l" />
          <Row ids={ROW_B} dir="r" />
        </div>
      </div>
    </section>
  );
}
