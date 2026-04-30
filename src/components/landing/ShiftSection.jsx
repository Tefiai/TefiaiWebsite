import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    pre: "The problem isn't your closet.",
    main: "It's that nothing adapts\nto your life.",
  },
  es: {
    pre: "El problema no es tu clóset.",
    main: "Es que nada se adapta\na tu vida.",
  },
  pt: {
    pre: "O problema não é o seu guarda-roupa.",
    main: "É que nada se adapta\nà sua vida.",
  },
};

export default function ShiftSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#FAF8F5] py-28 sm:py-40">
      <div className="max-w-3xl mx-auto px-6 sm:px-12">
        <motion.p
          className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1A17]/30 leading-snug mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {t.pre}
        </motion.p>
        <motion.p
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-[1.1] whitespace-pre-line"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          {t.main}
        </motion.p>
      </div>
    </section>
  );
}