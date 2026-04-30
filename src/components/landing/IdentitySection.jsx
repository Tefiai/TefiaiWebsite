import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  line1: {
    en: "You don't need more clothes.",
    es: 'No necesitas más ropa.',
    pt: 'Você não precisa de mais roupas.',
  },
  line2: {
    en: 'You need clarity in how you show up.',
    es: 'Necesitas claridad en cómo te presentas.',
    pt: 'Você precisa de clareza em como se apresenta.',
  },
  cta: {
    en: 'Be early to the future of personal styling.',
    es: 'Sé parte del futuro del estilo personal.',
    pt: 'Faça parte do futuro do estilo pessoal.',
  },
};

const BG_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/77176fbdf_b6_01_laughing_getting_dressed.jpg';

export default function IdentitySection() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#1C1A17]">
      <motion.img
        src={BG_IMG}
        alt="The moment of clarity"
        className="absolute inset-0 w-full h-full object-cover object-top"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 3, ease: 'easeOut' }}
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(10,8,5,0.96) 0%, rgba(10,8,5,0.7) 55%, rgba(10,8,5,0.2) 100%)'
      }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] mb-4">
            {copy.line1[lang] ?? copy.line1.en}
          </p>
          <p className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white/35 italic leading-[1.06] mb-14">
            {copy.line2[lang] ?? copy.line2.en}
          </p>
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#C4A882]/70">
            {copy.cta[lang] ?? copy.cta.en}
          </p>
        </motion.div>
      </div>
    </section>
  );
}