import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    label: 'The Vision',
    dim: "We're not building another fashion app.",
    bright: "We're building the operating system\nfor how people show up in the world.",
    sub: 'From closet chaos to confident clarity — for everyone.',
  },
  es: {
    label: 'La Visión',
    dim: 'No estamos construyendo otra app de moda.',
    bright: 'Estamos construyendo el sistema operativo\npara cómo las personas se presentan al mundo.',
    sub: 'Del caos al armario a la claridad con confianza — para todos.',
  },
  pt: {
    label: 'A Visão',
    dim: 'Não estamos construindo mais um app de moda.',
    bright: 'Estamos construindo o sistema operacional\npara como as pessoas se apresentam ao mundo.',
    sub: 'Do caos do guarda-roupa à clareza confiante — para todos.',
  },
};

export default function VisionSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="py-36 sm:py-56 bg-[#0E0D0B] overflow-hidden relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(196,168,130,0.06) 0%, transparent 70%)'
      }} />

      <div className="max-w-4xl mx-auto px-8 sm:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/40 mb-10">{t.label}</p>

          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/20 leading-[1.18] mb-5">
            {t.dim}
          </p>
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.18] whitespace-pre-line mb-12">
            {t.bright}
          </p>

          {/* Divider */}
          <motion.div
            className="w-12 h-px bg-[#C4A882]/40 mb-10"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            style={{ transformOrigin: 'left' }}
          />

          <p className="text-white/35 text-sm sm:text-base leading-relaxed max-w-sm italic font-light">
            {t.sub}
          </p>
        </motion.div>
      </div>
    </section>
  );
}