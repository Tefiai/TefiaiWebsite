import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    dim: "We're building the intelligence layer",
    bright: 'for how people show up in the world.',
  },
  es: {
    dim: 'Estamos construyendo la capa de inteligencia',
    bright: 'para cómo las personas se presentan al mundo.',
  },
  pt: {
    dim: 'Estamos construindo a camada de inteligência',
    bright: 'para como as pessoas se apresentam ao mundo.',
  },
};

export default function VisionSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="py-32 sm:py-52 bg-[#0E0D0B]">
      <div className="max-w-3xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/30 leading-[1.15] mb-4">
            {t.dim}
          </p>
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15]">
            {t.bright}
          </p>
        </motion.div>
      </div>
    </section>
  );
}