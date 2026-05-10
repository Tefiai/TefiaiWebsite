import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/5e38b01c2_a60c3bcb-9f4a-456a-89bc-7cd329b1460f.png';

const copy = {
  en: {
    label: 'The Problem',
    line1: 'You have options.',
    line2: 'But nothing feels right.',
    body: 'Every morning you face the same choice. And somehow, it never gets easier.',
  },
  es: {
    label: 'El Problema',
    line1: 'Tienes opciones.',
    line2: 'Pero nada se siente bien.',
    body: 'Cada mañana enfrentas la misma decisión. Y de algún modo, nunca se vuelve más fácil.',
  },
  pt: {
    label: 'O Problema',
    line1: 'Você tem opções.',
    line2: 'Mas nada parece certo.',
    body: 'Toda manhã você enfrenta a mesma escolha. E de alguma forma, nunca fica mais fácil.',
  },
};

export default function ProblemSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="relative overflow-hidden bg-[#1C1A17]" style={{ minHeight: '90vh' }}>
      <motion.img
        src={IMG}
        alt="Closet with too many clothes — decision fatigue"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
        decoding="async"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 3.5, ease: 'easeOut' }}
      />
      {/* Multi-layer gradients for depth */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(4,3,1,0.99) 0%, rgba(4,3,1,0.72) 38%, rgba(4,3,1,0.18) 70%, transparent 100%)'
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(4,3,1,0.82) 0%, rgba(4,3,1,0.2) 50%, transparent 75%)'
      }} />
      {/* Warm ambient glow bottom-left */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 55% 38% at 14% 88%, rgba(196,164,110,0.11) 0%, transparent 65%)'
      }} />

      <div className="relative z-10 flex items-end min-h-[90vh] pb-24 sm:pb-36 px-8 sm:px-16 max-w-4xl">
        <div>
          <motion.div
            className="flex items-center gap-3 mb-7"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <div className="w-5 h-px bg-[#C4A882]/50" />
            <p className="text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.55em] uppercase text-[#C4A882]/65">{t.label}</p>
          </motion.div>
          <motion.p
            className="font-serif text-[2.8rem] sm:text-6xl lg:text-7xl text-white leading-[1.02] mb-2"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            {t.line1}
          </motion.p>
          <motion.p
            className="font-serif text-[2.8rem] sm:text-6xl lg:text-7xl text-white/30 italic leading-[1.02] mb-10"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          >
            {t.line2}
          </motion.p>
          <motion.p
            className="text-white/80 text-[15px] sm:text-[16px] max-w-xs leading-[1.75]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.65 }}
          >
            {t.body}
          </motion.p>
        </div>
      </div>
    </section>
  );
}