import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    pre: "The problem isn't your closet.",
    main: "It's that nothing adapts\nto your life.",
    stat1: '73%', stat1l: 'of people feel lost getting dressed daily',
    stat2: '6 min', stat2l: 'wasted every morning on outfit decisions',
    stat3: '$1,200', stat3l: 'spent annually on clothes that never get worn',
  },
  es: {
    pre: "El problema no es tu clóset.",
    main: "Es que nada se adapta\na tu vida.",
    stat1: '73%', stat1l: 'se siente perdido al vestirse cada día',
    stat2: '6 min', stat2l: 'desperdiciados cada mañana en decidir ropa',
    stat3: '$1,200', stat3l: 'gastados anualmente en ropa que nunca se usa',
  },
  pt: {
    pre: "O problema não é o seu guarda-roupa.",
    main: "É que nada se adapta\nà sua vida.",
    stat1: '73%', stat1l: 'das pessoas se sente perdida ao se vestir',
    stat2: '6 min', stat2l: 'desperdiçados toda manhã em decisões de roupa',
    stat3: '$1,200', stat3l: 'gastos anualmente em roupas que nunca são usadas',
  },
};

export default function ShiftSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#FAF8F5] py-32 sm:py-48 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-12">

        {/* Main quote */}
        <div className="mb-24 sm:mb-32">
          <motion.p
            className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1A17]/35 leading-snug mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.pre}
          </motion.p>
          <motion.p
            className="font-serif text-[2.2rem] sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.06] whitespace-pre-line"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            {t.main}
          </motion.p>
        </div>

        {/* Gold rule */}
        <motion.div
          className="w-12 h-px bg-[#C4A882]/50 mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#DDD5C8]">
          {[
            { val: t.stat1, label: t.stat1l },
            { val: t.stat2, label: t.stat2l },
            { val: t.stat3, label: t.stat3l },
          ].map((s, i) => (
            <motion.div
              key={i}
              className="bg-[#FAF8F5] px-8 py-12 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
            >
              <p className="font-serif text-5xl sm:text-6xl text-[#1C1A17] mb-3 tracking-tight">{s.val}</p>
              <div className="w-6 h-px bg-[#C4A882]/40 mb-3" />
              <p className="text-[#6B5748] text-xs leading-relaxed">{s.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}