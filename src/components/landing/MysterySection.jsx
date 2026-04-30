import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const cards = [
  { top: '12%', left: '55%', label_en: 'Today\'s Outfit', label_es: 'Outfit de hoy', sub: 'Board meeting · Warm tones', delay: 0.2 },
  { top: '35%', left: '62%', label_en: 'Color Match', label_es: 'Combinación de color', sub: 'Ivory + Camel + Tan', delay: 0.45 },
  { top: '58%', left: '52%', label_en: 'Weekend Pack', label_es: 'Pack de fin de semana', sub: '5 items · 3 looks', delay: 0.7 },
];

export default function MysterySection() {
  const { lang } = useLang();

  return (
    <section className="py-28 sm:py-44 bg-[#1C1A17] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C4A882 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-7">
              {lang === 'en' ? 'The Intelligence' : 'La Inteligencia'}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] mb-7">
              {lang === 'en' ? (
                <>It already knows<br /><span className="italic text-white/35">what works for you.</span></>
              ) : (
                <>Ya sabe<br /><span className="italic text-white/35">lo que funciona para ti.</span></>
              )}
            </h2>
            <p className="text-white/38 text-base leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'AgentTefi learns your wardrobe, your life, and your moments — then makes the decision so you don\'t have to.'
                : 'AgentTefi aprende tu guardarropa, tu vida y tus momentos — y toma la decisión por ti.'}
            </p>
          </motion.div>

          {/* Mysterious UI */}
          <motion.div
            className="relative h-[480px] sm:h-[520px] flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4 }}
          >
            {/* Phone silhouette */}
            <div className="relative w-56 h-[420px] flex-shrink-0">
              {/* Phone shell */}
              <div className="absolute inset-0 rounded-[2.8rem] border border-white/10 bg-gradient-to-b from-white/5 to-white/2 backdrop-blur-sm" />
              {/* Screen glow */}
              <div className="absolute inset-3 rounded-[2.2rem] overflow-hidden">
                <div className="w-full h-full" style={{ background: 'linear-gradient(160deg, rgba(196,168,130,0.12) 0%, rgba(28,26,23,0.9) 60%)' }} />
                {/* Blurred screen content */}
                <div className="absolute inset-0 flex flex-col p-5 pt-8">
                  <p className="text-[#C4A882] text-[7px] tracking-[0.35em] uppercase mb-1 opacity-70">Good morning, Sofia</p>
                  <p className="text-white font-serif text-sm mb-4" style={{ filter: 'blur(0px)' }}>Today's outfit<br />is ready.</p>
                  <div className="grid grid-cols-2 gap-2 flex-1 mb-4" style={{ filter: 'blur(2px)', opacity: 0.5 }}>
                    {['bg-[#D4C4A8]', 'bg-[#E8E0D0]', 'bg-[#C8B890]', 'bg-[#B8956A]'].map((c, i) => (
                      <div key={i} className={`${c} rounded-lg`} />
                    ))}
                  </div>
                  <div className="rounded-xl py-2 text-center opacity-60" style={{ background: 'linear-gradient(135deg, #B8934A, #7A5030)', filter: 'blur(1px)' }}>
                    <p className="text-white text-[7px] tracking-[0.2em] uppercase">View Outfit</p>
                  </div>
                </div>
              </div>
              {/* Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#1C1A17] rounded-b-xl z-10" />
            </div>

            {/* Floating cards */}
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className="absolute bg-[#FAF8F5]/8 border border-white/10 backdrop-blur-md px-4 py-3"
                style={{ top: card.top, left: card.left, borderRadius: '6px', minWidth: '140px' }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: card.delay }}
              >
                <p className="text-[#C4A882] text-[8px] tracking-[0.25em] uppercase mb-1">
                  {lang === 'en' ? card.label_en : card.label_es}
                </p>
                <p className="text-white/50 text-[9px] leading-snug">{card.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}