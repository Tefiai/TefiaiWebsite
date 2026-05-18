import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    pre: "The problem isn't your closet.",
    main: "It's that nothing adapts\nto your life.",
    sub: "We don't just suggest outfits. We adapt style to your life.",
    stat1: '73%', stat1l: 'of people feel lost getting dressed every single day',
    stat2: '6 min', stat2l: 'wasted every morning on outfit decisions',
    stat3: '$1,200', stat3l: 'spent annually on clothes that never get worn',
  },
  es: {
    pre: "El problema no es tu clóset.",
    main: "Es que nada se adapta\na tu vida.",
    sub: "No solo sugerimos outfits. Adaptamos el estilo a tu vida.",
    stat1: '73%', stat1l: 'se siente perdido al vestirse cada día',
    stat2: '6 min', stat2l: 'desperdiciados cada mañana en decidir ropa',
    stat3: '$1,200', stat3l: 'gastados anualmente en ropa que nunca se usa',
  },
  pt: {
    pre: "O problema não é o seu guarda-roupa.",
    main: "É que nada se adapta\nà sua vida.",
    sub: "Não apenas sugerimos looks. Adaptamos o estilo à sua vida.",
    stat1: '73%', stat1l: 'das pessoas se sente perdida ao se vestir',
    stat2: '6 min', stat2l: 'desperdiçados toda manhã em decisões de roupa',
    stat3: '$1,200', stat3l: 'gastos anualmente em roupas que nunca são usadas',
  },
};

export default function ShiftSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#0C0A08] py-32 sm:py-48 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 55% at 50% 85%, rgba(196,164,110,0.07) 0%, transparent 70%)'
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 40% at 10% 20%, rgba(196,164,110,0.04) 0%, transparent 60%)'
      }} />
      <div className="max-w-5xl mx-auto px-6 sm:px-12">

        {/* Main quote */}
        <div className="mb-20 sm:mb-28">
          <motion.p
            className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] text-white/20 leading-snug mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.pre}
          </motion.p>
          <motion.p
            className="font-serif text-[2.2rem] sm:text-5xl lg:text-6xl text-white leading-[1.05] whitespace-pre-line mb-8"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            {t.main}
          </motion.p>
          <motion.p
            className="text-[#C4A882]/70 text-sm sm:text-base font-light italic max-w-md leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {t.sub}
          </motion.p>
        </div>

        {/* Gold rule */}
        <motion.div
          className="w-12 h-px bg-[#C4A882]/40 mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Accent image */}
        <motion.div
          className="mb-16 sm:mb-20 overflow-hidden rounded-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxHeight: '280px' }}
        >
          <img
            src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/5e38b01c2_a60c3bcb-9f4a-456a-89bc-7cd329b1460f.png"
            alt="Morning routine with style app"
            className="w-full object-cover object-top"
            style={{ height: '280px' }}
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/[0.06]">
          {[
            { val: t.stat1, label: t.stat1l },
            { val: t.stat2, label: t.stat2l },
            { val: t.stat3, label: t.stat3l },
          ].map((s, i) => (
            <motion.div
              key={i}
              className="bg-[#0C0A08] px-8 py-14 group relative overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.14 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{
                background: 'radial-gradient(ellipse 80% 60% at 30% 80%, rgba(196,164,110,0.06) 0%, transparent 70%)'
              }} />
              <p className="font-serif text-5xl sm:text-6xl text-white mb-4 tracking-tight leading-none">{s.val}</p>
              <div className="w-8 h-px bg-[#C4A882]/35 mb-4 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C4A882]/60" />
              <p className="text-white/55 text-[13px] leading-[1.75] max-w-[200px]">{s.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}