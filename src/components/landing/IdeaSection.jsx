import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const lines_en = [
  { text: "So we built something different.", accent: false },
  { text: "", accent: false },
  { text: "An intelligence that moves with you.", accent: true },
  { text: "Adjusts with you.", accent: true },
  { text: "Thinks with you.", accent: true },
];

const lines_es = [
  { text: "Por eso construimos algo diferente.", accent: false },
  { text: "", accent: false },
  { text: "Una inteligencia que se mueve contigo.", accent: true },
  { text: "Se ajusta contigo.", accent: true },
  { text: "Piensa contigo.", accent: true },
];

export default function IdeaSection() {
  const { lang } = useLang();
  const lines = lang === 'en' ? lines_en : lines_es;

  return (
    <section className="py-32 sm:py-48 bg-[#1C1A17]">
      <div className="max-w-4xl mx-auto px-8 sm:px-12">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            className={`font-serif text-3xl sm:text-5xl lg:text-6xl leading-snug ${
              line.text === '' ? 'h-6 sm:h-10' : ''
            } ${line.accent ? 'text-[#A8874A]' : 'text-[#F5F2EC]'}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </section>
  );
}