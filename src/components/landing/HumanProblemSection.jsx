import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const lines_en = [
  "You've tried organizing.",
  "Buying new clothes.",
  "Saving outfits.",
  "",
  "And somehow…",
  "it still feels hard every morning.",
];

const lines_es = [
  "Has intentado organizar.",
  "Comprar ropa nueva.",
  "Guardar outfits.",
  "",
  "Y aún así…",
  "cada mañana se siente difícil.",
];

export default function HumanProblemSection() {
  const { lang } = useLang();
  const lines = lang === 'en' ? lines_en : lines_es;

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC]">
      <div className="max-w-2xl mx-auto px-8 sm:px-12">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            className={`font-serif leading-relaxed ${
              line === ''
                ? 'mb-8'
                : i >= lines.indexOf(lines.find(l => l.includes('somehow') || l.includes('aún')))
                  ? 'text-2xl sm:text-3xl text-[#1C1A17] mb-3'
                  : 'text-2xl sm:text-3xl text-[#8C7B6B] mb-3'
            }`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 1, delay: i * 0.1 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </section>
  );
}