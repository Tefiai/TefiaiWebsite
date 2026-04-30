import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=2200&q=90&auto=format&fit=crop&crop=entropy',
    en_line1: 'You have options.',
    en_line2: 'But nothing feels right.',
    es_line1: 'Tienes opciones.',
    es_line2: 'Pero nada se siente correcto.',
    label_en: 'Closet Confusion',
    label_es: 'La confusión',
  },
  {
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=2200&q=90&auto=format&fit=crop&crop=center',
    en_line1: 'You pack everything.',
    en_line2: 'Or forget what matters.',
    es_line1: 'Empacas todo.',
    es_line2: 'O olvidas lo importante.',
    label_en: 'Travel Packing',
    label_es: 'El equipaje',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2200&q=90&auto=format&fit=crop&crop=center',
    en_line1: 'You want to feel your best.',
    en_line2: "But don't know what that is.",
    es_line1: 'Quieres sentirte increíble.',
    es_line2: 'Pero no sabes cómo.',
    label_en: 'The Mirror Moment',
    label_es: 'El momento frente al espejo',
  },
  {
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=2200&q=90&auto=format&fit=crop&crop=center',
    en_line1: "You don't have time",
    en_line2: 'to figure it out.',
    es_line1: 'No tienes tiempo',
    es_line2: 'para pensarlo.',
    label_en: 'Daily Life',
    label_es: 'La vida diaria',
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
            className="absolute inset-0 w-full h-full object-cover object-center"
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