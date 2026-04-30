import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/52da4e199_b5_01_man_closet_crisis.jpg',
    en_line1: 'You have options.',
    en_line2: 'But nothing feels right.',
    es_line1: 'Tienes opciones.',
    es_line2: 'Pero nada se siente correcto.',
    label_en: 'Closet Confusion',
    label_es: 'La confusión',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/073f798dc_b2_07_girls_trip_packing.jpg',
    en_line1: 'You pack everything.',
    en_line2: 'Or forget what matters.',
    es_line1: 'Empacas todo.',
    es_line2: 'O olvidas lo importante.',
    label_en: 'Travel Packing',
    label_es: 'El equipaje',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/e943a6fdc_b6_09_sitting_floor_overwhelmed.jpg',
    en_line1: 'Clothes everywhere.',
    en_line2: 'Still nothing to wear.',
    es_line1: 'Ropa por todas partes.',
    es_line2: 'Y aun así, nada que ponerte.',
    label_en: 'The Overwhelm',
    label_es: 'El agotamiento',
    pos: 'object-center',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/7b326c9ef_img4_daily_life.jpg',
    en_line1: "You don't have time",
    en_line2: 'to figure it out.',
    es_line1: 'No tienes tiempo',
    es_line2: 'para pensarlo.',
    label_en: 'The Morning Rush',
    label_es: 'La prisa matutina',
    pos: 'object-center',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section>
      {moments.map((m, i) => (
        <div key={i} className="relative h-[75vh] sm:h-[90vh] overflow-hidden">
          <motion.img
            src={m.img}
            alt={m.en_line1}
            className={`absolute inset-0 w-full h-full object-cover ${m.pos}`}
            loading="eager"
            decoding="async"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: 'easeOut' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,8,5,0.88) 0%, rgba(10,8,5,0.3) 45%, rgba(10,8,5,0.05) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,8,5,0.3) 0%, transparent 60%)' }} />

          <div className="absolute bottom-10 sm:bottom-16 left-8 sm:left-16 max-w-2xl">
            <motion.p
              className="text-[8px] tracking-[0.5em] uppercase text-[#C4A882]/60 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {String(i + 1).padStart(2, '0')} — {lang === 'en' ? m.label_en : m.label_es}
            </motion.p>
            <motion.p
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              {lang === 'en' ? m.en_line1 : m.es_line1}<br />
              <span className="italic text-white/45">{lang === 'en' ? m.en_line2 : m.es_line2}</span>
            </motion.p>
          </div>
        </div>
      ))}
    </section>
  );
}