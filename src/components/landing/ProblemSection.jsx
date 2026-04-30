import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/3672ccad8_b3_05_morning_floor_clothes.jpg';

const copy = {
  en: { label: 'The Problem', line1: 'You have options.', line2: 'But nothing feels right.' },
  es: { label: 'El Problema', line1: 'Tienes opciones.', line2: 'Pero nada se siente bien.' },
  pt: { label: 'O Problema', line1: 'Você tem opções.', line2: 'Mas nada parece certo.' },
};

export default function ProblemSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="relative overflow-hidden bg-[#1C1A17]" style={{ minHeight: '70vh' }}>
      <motion.img
        src={IMG}
        alt="Closet with too many clothes — decision fatigue"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
        decoding="async"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(10,8,5,0.9) 0%, rgba(10,8,5,0.45) 50%, rgba(10,8,5,0.1) 100%)'
      }} />

      <div className="relative z-10 flex items-end min-h-[70vh] pb-16 sm:pb-24 px-8 sm:px-16">
        <div>
          <motion.p
            className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {t.label}
          </motion.p>
          <motion.p
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            {t.line1}
          </motion.p>
          <motion.p
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white/40 italic leading-[1.08]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          >
            {t.line2}
          </motion.p>
        </div>
      </div>
    </section>
  );
}