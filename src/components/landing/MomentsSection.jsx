import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    en: { moment: 'Morning', line: 'No time. It knows.' },
    es: { moment: 'La mañana', line: 'Sin tiempo. Ya lo sabe.' },
  },
  {
    en: { moment: 'Travel', line: 'Where you\'re going. What you need.' },
    es: { moment: 'El viaje', line: 'A dónde vas. Lo que necesitas.' },
  },
  {
    en: { moment: 'Work day', line: 'What you have to do. Who you need to be.' },
    es: { moment: 'El trabajo', line: 'Lo que debes hacer. Quién debes ser.' },
  },
  {
    en: { moment: 'Low energy', line: 'It adjusts. So you don\'t have to.' },
    es: { moment: 'Sin energía', line: 'Se ajusta. Para que tú no tengas que hacerlo.' },
  },
  {
    en: { moment: 'High performance', line: 'It shows up before you do.' },
    es: { moment: 'Máximo rendimiento', line: 'Aparece antes que tú.' },
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#EDE8DF]">
      <div className="max-w-5xl mx-auto px-8 sm:px-12">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-16">
          {lang === 'en' ? 'Life, not features' : 'La vida, no funciones'}
        </p>
        <div className="space-y-0 divide-y divide-[#1C1A17]/10">
          {moments.map((m, i) => {
            const { moment, line } = lang === 'en' ? m.en : m.es;
            return (
              <motion.div
                key={moment}
                className="group flex flex-col sm:flex-row sm:items-center sm:justify-between py-8 sm:py-10 gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: i * 0.08 }}
              >
                <span className="font-serif text-2xl sm:text-3xl text-[#1C1A17] group-hover:text-[#A8874A] transition-colors duration-500">
                  {moment}
                </span>
                <span className="text-sm sm:text-base text-[#8C7B6B] font-light sm:text-right max-w-xs">
                  {line}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}