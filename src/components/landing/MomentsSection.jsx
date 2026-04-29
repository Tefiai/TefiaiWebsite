import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Real life scenes — candid, imperfect, relatable moments
const moments = [
  {
    // Busy morning — clothes on bed/chair, real home, time pressure feeling
    img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you have 5 minutes.',
    es: 'Algunas mañanas tienes 5 minutos.',
    pos: 'object-center',
  },
  {
    // Open suitcase on bed — clothes being selected for travel
    img: 'https://images.unsplash.com/photo-1553322579-d5d5e3e52b28?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you need certainty.',
    es: 'Algunos días necesitas certeza.',
    pos: 'object-center',
  },
  {
    // Getting dressed — mirror moment, natural light, real home bathroom
    img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=2000&q=90&fit=crop&crop=center',
    en: 'Some days, you want to feel right.',
    es: 'Algunos días quieres sentirte bien.',
    pos: 'object-center',
  },
  {
    // Leaving home — simple confident outfit, natural light at door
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