import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const PHONE_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg';

const copy = {
  en: { label: 'The Product', heading: 'It already knows\nwhat works for you.' },
  es: { label: 'El Producto', heading: 'Ya sabe\nlo que te funciona.' },
  pt: { label: 'O Produto', heading: 'Já sabe\no que funciona para você.' },
};

export default function ProductGlimpse() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#1C1A17] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[55vw] lg:min-h-full"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={PHONE_IMG}
            alt="AgentTefi — outfit recommendation in action"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(28,26,23,0.15) 0%, rgba(28,26,23,0.5) 100%)'
          }} />
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex items-center px-10 sm:px-16 py-20 sm:py-28"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-8">{t.label}</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] whitespace-pre-line">
              {t.heading}
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}