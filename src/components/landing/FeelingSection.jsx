import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const lines_en = [
  "Some days you have time.",
  "Some days you don't.",
  "",
  "Some days you feel focused.",
  "Some days everything is chaos.",
  "",
  "And every time…",
  "you feel like you have to start again.",
];

const lines_es = [
  "Algunos días tienes tiempo.",
  "Otros no.",
  "",
  "Algunos días estás enfocado.",
  "Otros todo es caos.",
  "",
  "Y cada vez…",
  "sientes que tienes que empezar de nuevo.",
];

export default function FeelingSection() {
  const { lang } = useLang();
  const lines = lang === 'en' ? lines_en : lines_es;

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC]">
      <div className="max-w-3xl mx-auto px-8 sm:px-12">
        <div className="space-y-3">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className={`font-serif text-2xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug ${line === '' ? 'h-4 sm:h-8' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}