import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const BRANDS_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg';

const copy = {
  en: {
    label: 'The Marketplace',
    line1: 'We connect you to brands that fit you.',
    line2: 'Not trends.\nNot noise.',
  },
  es: {
    label: 'El Marketplace',
    line1: 'Te conectamos con marcas que encajan contigo.',
    line2: 'No tendencias.\nNo ruido.',
  },
  pt: {
    label: 'O Marketplace',
    line1: 'Conectamos você a marcas que combinam com você.',
    line2: 'Sem tendências.\nSem ruído.',
  },
};

export default function MarketplaceSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#1C1A17] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[55vw] lg:min-h-full order-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={BRANDS_IMG}
            alt="Person browsing curated clothing recommendations"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(28,26,23,0.1) 0%, rgba(28,26,23,0.5) 100%)'
          }} />
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex items-center px-10 sm:px-16 py-20 sm:py-28 order-2"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-10">{t.label}</p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] mb-6">
              {t.line1}
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-white/28 italic leading-[1.4] whitespace-pre-line">
              {t.line2}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}