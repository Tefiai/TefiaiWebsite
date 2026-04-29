import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Cinematic lifestyle — luxury apartment, mirror, city night, relaxed home
const moments = [
  {
    img: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=2000&q=92&fit=crop&crop=center',
    en: 'Some days, you have 5 minutes.',
    es: 'Algunas mañanas tienes 5 minutos.',
    pos: 'object-center',
  },
  {
    img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=2000&q=92&fit=crop&crop=center',
    en: 'Some days, you need certainty.',
    es: 'Algunos días necesitas certeza.',
    pos: 'object-top',
  },
  {
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=2000&q=92&fit=crop&crop=top',
    en: 'Some days, you want to feel your best.',
    es: 'Algunos días quieres sentirte en tu mejor momento.',
    pos: 'object-top',
  },
  {
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=92&fit=crop&crop=center',
    en: 'Every day, you deserve clarity.',
    es: 'Cada día mereces claridad.',
    pos: 'object-center',
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section>
      {moments.map((m, i) => (
        <div key={i} className="relative h-[70vh] sm:h-[80vh] overflow-hidden">
          <motion.img
            src={m.img}
            alt={m.en}
            className={`absolute inset-0 w-full h-full object-cover ${m.pos}`}
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
          {/* Grain */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '128px',
          }} />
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