import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/1f699ebda_image_b2_03.png',
    en: 'Some mornings, you have no time.',
    es: 'Hay mañanas en que no tienes tiempo.',
    pt: 'Algumas manhãs, você não tem tempo.',
    label_en: 'The Morning Rush',
    label_es: 'La Prisa Matutina',
    label_pt: 'A Pressa Matinal',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/d118586d7_image_07_street_fashion.png',
    en: 'Some days, nothing feels right.',
    es: 'Hay días en que nada se siente bien.',
    pt: 'Alguns dias, nada parece certo.',
    label_en: 'The Decision',
    label_es: 'La Decisión',
    label_pt: 'A Decisão',
    pos: 'object-top',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fa5c64d31_image_04_suitcase_packing.png',
    en: 'Some trips, you overpack.',
    es: 'En algunos viajes, llevas demasiado.',
    pt: 'Em algumas viagens, você leva demais.',
    label_en: 'The Suitcase',
    label_es: 'El Equipaje',
    label_pt: 'A Mala',
    pos: 'object-center',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section>
      {moments.map((m, i) => {
        const caption = lang === 'es' ? m.es : lang === 'pt' ? m.pt : m.en;
        const label = lang === 'es' ? m.label_es : lang === 'pt' ? m.label_pt : m.label_en;
        return (
          <div key={i} className="relative overflow-hidden" style={{ height: '88vh' }}>
            <motion.img
              src={m.img}
              alt={m.en}
              className={`absolute inset-0 w-full h-full object-cover ${m.pos}`}
              loading="eager"
              decoding="async"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 3, ease: 'easeOut' }}
            />

            {/* Rich layered gradients */}
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(4,3,1,0.99) 0%, rgba(4,3,1,0.65) 30%, rgba(4,3,1,0.15) 62%, transparent 100%)'
            }} />
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to right, rgba(4,3,1,0.82) 0%, rgba(4,3,1,0.15) 50%, transparent 75%)'
            }} />
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse 45% 30% at 15% 90%, rgba(196,164,110,0.1) 0%, transparent 65%)'
            }} />

            {/* Section number — vertical rule */}
            <div className="absolute top-10 right-8 sm:right-14 flex flex-col items-center gap-3">
              <span className="text-[8px] tracking-[0.4em] uppercase text-white/15">{String(i + 1).padStart(2, '0')}</span>
              <div className="w-px bg-white/10" style={{ height: '60px' }} />
            </div>

            {/* Text content */}
            <div className={`absolute ${i === 0 ? 'inset-0 flex flex-col items-center justify-center text-center px-6' : 'bottom-12 sm:bottom-20 left-6 sm:left-16 right-6 sm:right-auto max-w-2xl'}`}>
              <motion.div
                className="flex items-center gap-3 mb-5"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 }}
              >
                <div className="w-5 h-px bg-[#C4A882]/50" />
                <p className="text-[10px] sm:text-[11px] md:text-[12px] tracking-[0.4em] uppercase text-[#C4A882]/90">{label}</p>
              </motion.div>

              <motion.p
                className="font-serif text-[2.2rem] sm:text-5xl lg:text-6xl text-white leading-[1.04] drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                {caption}
              </motion.p>
            </div>

            {/* Bottom edge blend */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#0C0A07]" />
          </div>
        );
      })}
    </section>
  );
}