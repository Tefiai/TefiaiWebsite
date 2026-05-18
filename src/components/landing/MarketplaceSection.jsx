import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const BRANDS_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/ba2192bf3_image_08_clothes_flatlay.png';

const copy = {
  en: {
    label: 'The Marketplace',
    line1: 'We connect you to brands\nthat actually fit you.',
    line2: 'Not trends. Not noise.\nOnly what works for your body, your life, your style.',
    tag: 'Curated. Intelligent. Yours.',
  },
  es: {
    label: 'El Marketplace',
    line1: 'Te conectamos con marcas\nque realmente encajan contigo.',
    line2: 'Sin tendencias. Sin ruido.\nSolo lo que funciona para tu cuerpo, tu vida, tu estilo.',
    tag: 'Curado. Inteligente. Tuyo.',
  },
  pt: {
    label: 'O Marketplace',
    line1: 'Conectamos você a marcas\nque realmente combinam com você.',
    line2: 'Sem tendências. Sem ruído.\nSó o que funciona para seu corpo, sua vida, seu estilo.',
    tag: 'Curado. Inteligente. Seu.',
  },
};

export default function MarketplaceSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#0A0907] overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/15 to-transparent" />
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

        {/* Text — left on desktop */}
        <motion.div
          className="flex items-center px-10 sm:px-16 lg:px-20 py-24 sm:py-32 order-2 lg:order-1"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[#C4A882]/80 mb-10">{t.label}</p>
            <h2 className="font-serif text-[1.9rem] sm:text-4xl lg:text-5xl text-white leading-[1.08] whitespace-pre-line mb-8">
              {t.line1}
            </h2>
            <p className="text-white/65 text-sm sm:text-[15px] leading-[1.8] whitespace-pre-line mb-10">
              {t.line2}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-4 h-px bg-[#C4A882]/40" />
              <p className="text-[9px] tracking-[0.38em] uppercase text-[#C4A882]/65">{t.tag}</p>
            </div>
          </div>
        </motion.div>

        {/* Image — right on desktop */}
        <motion.div
          className="relative overflow-hidden min-h-[65vw] lg:min-h-full order-1 lg:order-2"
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
            transition={{ duration: 2.6, ease: 'easeOut' }}
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to left, rgba(10,9,7,0.5) 0%, rgba(10,9,7,0.1) 45%, transparent 70%)'
          }} />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(10,9,7,0.4) 0%, transparent 40%)'
          }} />
        </motion.div>

      </div>
    </section>
  );
}