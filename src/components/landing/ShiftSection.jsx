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
    <section className="bg-[#F7F4EE] py-32 sm:py-48 overflow-hidden relative">
      {/* Subtle top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/20 to-transparent" />
      <div className="max-w-5xl mx-auto px-6 sm:px-12">

        {/* Main quote */}
        <div className="mb-24 sm:mb-32">
          <motion.p
            className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] text-[#1C1A17]/30 leading-snug mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.pre}
          </motion.p>
          <motion.p
            className="font-serif text-[2.2rem] sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.05] whitespace-pre-line"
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

        {/* Accent image */}
        <motion.div
          className="mb-16 sm:mb-20 overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxHeight: '260px' }}
        >
          <img
            src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fe6e6f517_image_new_02_coffee_outfit.png"
            alt="Morning routine with style app"
            className="w-full object-cover object-top"
            style={{ height: '260px' }}
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#D8CEBD]">
          {[
            { val: t.stat1, label: t.stat1l },
            { val: t.stat2, label: t.stat2l },
            { val: t.stat3, label: t.stat3l },
          ].map((s, i) => (
            <motion.div
              key={i}
              className="bg-[#F7F4EE] px-8 py-14 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
            >
              <p className="font-serif text-5xl sm:text-6xl text-[#1C1A17] mb-4 tracking-tight">{s.val}</p>
              <div className="w-8 h-px bg-[#C4A882]/50 mb-4" />
              <p className="text-[#5C4A3A] text-[13px] leading-[1.7]">{s.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}