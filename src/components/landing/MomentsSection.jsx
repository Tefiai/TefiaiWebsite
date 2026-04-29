import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1600&q=85&fit=crop',
    en: 'Some mornings, you have 5 minutes.',
    es: 'Algunas mañanas tienes 5 minutos.',
  },
  {
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1600&q=85&fit=crop',
    en: 'Some days, you need to feel unstoppable.',
    es: 'Algunos días necesitas sentirte imparable.',
  },
  {
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=85&fit=crop',
    en: 'Some days, you just want it to be easy.',
    es: 'Algunos días solo quieres que sea fácil.',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section className="bg-[#1C1A17]">
      {moments.map((m, i) => (
        <motion.div
          key={i}
          className="relative h-[60vh] sm:h-[70vh] overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2 }}
        >
          <img
            src={m.img}
            alt={m.en}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          <div className="absolute bottom-10 sm:bottom-14 left-8 sm:left-14 right-8 sm:right-14">
            <motion.p
              className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {lang === 'en' ? m.en : m.es}
            </motion.p>
          </div>
        </motion.div>
      ))}
    </section>
  );
}