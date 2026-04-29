import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// ALL closet/wardrobe world — clothes always visible
const moments = [
  {
    // Clothes laid out on bed — choosing the day's outfit, warm bedroom
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you have 5 minutes.',
    es: 'Algunas mañanas tienes 5 minutos.',
    pos: 'object-center',
  },
  {
    // Person looking at clothes on hangers — closet decision moment
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you need certainty.',
    es: 'Algunos días necesitas certeza.',
    pos: 'object-center',
  },
  {
    // Suitcase open on bed with wardrobe clothes — travel packing, closet context
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you want to feel right.',
    es: 'Algunos días quieres sentirte bien.',
    pos: 'object-center',
  },
  {
    // Person leaving — clean simple outfit, the result of a good decision
    img: 'https://images.unsplash.com/photo-1483181957632-8bda974cbc91?w=2000&q=90&fit=crop&crop=top',
    en: 'Every day, you deserve clarity.',
    es: 'Cada día mereces claridad.',
    pos: 'object-top',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section>
      {moments.map((m, i) => (
        <div key={i} className="relative h-[70vh] sm:h-[85vh] overflow-hidden">
          <motion.img
            src={m.img}
            alt={m.en}
            className={`absolute inset-0 w-full h-full object-cover ${m.pos}`}
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

          <div className="absolute bottom-10 sm:bottom-16 left-8 sm:left-14">
            <motion.p
              className="text-[8px] tracking-[0.4em] uppercase text-[#A8874A]/70 mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {String(i + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
            </motion.p>
            <motion.p
              className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white max-w-xl leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 }}
            >
              {lang === 'en' ? m.en : m.es}
            </motion.p>
          </div>
        </div>
      ))}
    </section>
  );
}