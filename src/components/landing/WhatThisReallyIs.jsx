import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  label: { en: 'What This Really Is', es: 'Lo Que Esto Realmente Es', pt: 'O Que Isso Realmente É' },
  lines: {
    en: [
      'Personal styling was never built for everyone.',
      'It was expensive.',
      'Exclusive.',
      'Out of reach.',
      'Until now.',
    ],
    es: [
      'El estilismo personal nunca fue para todos.',
      'Era costoso.',
      'Exclusivo.',
      'Inalcanzable.',
      'Hasta ahora.',
    ],
    pt: [
      'O estilo pessoal nunca foi feito para todos.',
      'Era caro.',
      'Exclusivo.',
      'Inacessível.',
      'Até agora.',
    ],
  },
};

export default function WhatThisReallyIs() {
  const { lang } = useLang();
  const lines = copy.lines[lang] ?? copy.lines.en;

  return (
    <section className="bg-[#FAF8F5] py-32 sm:py-52">
      <div className="max-w-4xl mx-auto px-6 sm:px-12">
        <motion.p
          className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-14"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {copy.label[lang] ?? copy.label.en}
        </motion.p>

        <div className="space-y-3 sm:space-y-4">
          {lines.map((line, i) => {
            const isLast = i === lines.length - 1;
            return (
              <motion.p
                key={i}
                className={`font-serif leading-[1.08] ${
                  isLast
                    ? 'text-4xl sm:text-6xl lg:text-7xl text-[#1C1A17]'
                    : i === 0
                    ? 'text-2xl sm:text-3xl text-[#1C1A17]/70'
                    : 'text-xl sm:text-2xl text-[#1C1A17]/38 italic'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
              >
                {line}
              </motion.p>
            );
          })}
        </div>
      </div>
    </section>
  );
}