import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const moments = [
  {
    en: { label: 'Morning rush', line: 'Some days you have 5 minutes.' },
    es: { label: 'Las mañanas', line: 'Algunos días tienes 5 minutos.' },
  },
  {
    en: { label: 'Travel', line: 'A new city. The same you.' },
    es: { label: 'El viaje', line: 'Una ciudad nueva. El mismo tú.' },
  },
  {
    en: { label: 'Work presentation', line: 'You need to show up fully.' },
    es: { label: 'La presentación', line: 'Necesitas estar completamente presente.' },
  },
  {
    en: { label: 'Weekend', line: 'No agenda. Just ease.' },
    es: { label: 'El fin de semana', line: 'Sin agenda. Solo calma.' },
  },
  {
    en: { label: 'Low energy days', line: 'It still has you covered.' },
    es: { label: 'Días sin energía', line: 'Aun así, te tiene cubierto.' },
  },
];

export default function MomentsSection() {
  const { lang } = useLang();

  return (
    <section className="py-40 sm:py-56 bg-[#1C1A17]">
      <div className="max-w-4xl mx-auto px-8 sm:px-12">
        <motion.p
          className="text-[9px] tracking-[0.4em] uppercase text-[#A8874A]/60 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {lang === 'en' ? 'Life moments' : 'Momentos de la vida'}
        </motion.p>

        <div className="divide-y divide-[#F5F2EC]/8">
          {moments.map((m, i) => {
            const d = lang === 'en' ? m.en : m.es;
            return (
              <motion.div
                key={i}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-8 sm:py-10 gap-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1, delay: i * 0.07 }}
              >
                <span className="font-serif text-xl sm:text-2xl text-[#F5F2EC]/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-2xl sm:text-3xl text-[#F5F2EC] flex-1 sm:px-12">
                  {d.label}
                </span>
                <span className="text-sm text-[#A8874A]/70 font-light italic sm:text-right max-w-[200px]">
                  {d.line}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}