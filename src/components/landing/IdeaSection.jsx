import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function IdeaSection() {
  const { lang } = useLang();

  const lines_en = [
    { text: 'So we built something that does.', muted: false },
    { text: '', muted: false },
    { text: 'It learns you.', muted: false, gold: true },
    { text: 'Moves with you.', muted: false, gold: true },
    { text: 'Decides with you.', muted: false, gold: true },
  ];

  const lines_es = [
    { text: 'Por eso construimos algo que sí lo hace.', muted: false },
    { text: '', muted: false },
    { text: 'Te aprende.', muted: false, gold: true },
    { text: 'Se mueve contigo.', muted: false, gold: true },
    { text: 'Decide contigo.', muted: false, gold: true },
  ];

  const lines = lang === 'en' ? lines_en : lines_es;

  return (
    <section className="py-40 sm:py-60 bg-[#1C1A17]">
      <div className="max-w-2xl mx-auto px-8 sm:px-12">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            className={`font-serif text-3xl sm:text-4xl lg:text-5xl leading-snug ${
              line.text === '' ? 'h-8 sm:h-12' : ''
            } ${line.gold ? 'text-[#A8874A]' : 'text-[#F5F2EC]'}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </section>
  );
}