import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1800&q=90&fit=crop&crop=center',
    en: 'Some days, you have 5 minutes.',
    es: 'Algunas mañanas tienes 5 minutos.',
  },
  {
    img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1800&q=90&fit=crop&crop=center',
    en: 'Some days, you need certainty.',
    es: 'Algunos días necesitas certeza.',
  },
  {
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=90&fit=crop&crop=center',
    en: 'Some days, you want to feel your best.',
    es: 'Algunos días quieres sentirte en tu mejor momento.',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section>
      {moments.map((m, i) => (
        <motion.div
          key={i}
          className="relative h-[65vh] sm:h-[75vh] overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.3 }}
        >
          <img src={m.img} alt={m.en} className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute bottom-10 sm:bottom-16 left-8 sm:left-14 right-8 sm:right-14">
            <motion.p
              className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white max-w-2xl leading-tight"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2 }}
            >
              {lang === 'en' ? m.en : m.es}
            </motion.p>
          </div>
        </motion.div>
      ))}
    </section>
  );
}