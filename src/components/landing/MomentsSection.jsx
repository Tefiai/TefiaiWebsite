import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/7b326c9ef_img4_daily_life.jpg',
    en: 'Some mornings, you have no time.',
    es: 'Hay mañanas en que no tienes tiempo.',
    pt: 'Algumas manhãs, você não tem tempo.',
    label_en: 'The Morning Rush',
    label_es: 'La Prisa Matutina',
    label_pt: 'A Pressa Matinal',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/52da4e199_b5_01_man_closet_crisis.jpg',
    en: 'Some days, nothing works.',
    es: 'Hay días en que nada funciona.',
    pt: 'Alguns dias, nada funciona.',
    label_en: 'Closet Decision',
    label_es: 'La Decisión',
    label_pt: 'A Decisão',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/073f798dc_b2_07_girls_trip_packing.jpg',
    en: 'Some trips, you overpack.',
    es: 'En algunos viajes, llevas demasiado.',
    pt: 'Em algumas viagens, você leva demais.',
    label_en: 'Packing Stress',
    label_es: 'El Equipaje',
    label_pt: 'O Bagagismo',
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
          <div key={i} className="relative overflow-hidden" style={{ height: '75vh' }}>
            <motion.img
              src={m.img}
              alt={m.en}
              className={`absolute inset-0 w-full h-full object-cover ${m.pos}`}
              loading="eager"
              decoding="async"
              initial={{ scale: 1.05 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: 'easeOut' }}
            />
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(10,8,5,0.85) 0%, rgba(10,8,5,0.2) 55%, rgba(10,8,5,0.04) 100%)'
            }} />

            <div className="absolute bottom-10 sm:bottom-16 left-8 sm:left-16 max-w-xl">
              <motion.p
                className="text-[8px] tracking-[0.5em] uppercase text-[#C4A882]/55 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 }}
              >
                {String(i + 1).padStart(2, '0')} — {label}
              </motion.p>
              <motion.p
                className="font-serif text-3xl sm:text-5xl text-white leading-[1.1]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              >
                {caption}
              </motion.p>
            </div>
          </div>
        );
      })}
    </section>
  );
}