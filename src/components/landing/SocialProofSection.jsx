import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function SocialProofSection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC]">
      <div className="max-w-3xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#1C1A17] leading-none mb-8">
            4,200+
          </p>
          <p className="font-serif text-xl sm:text-2xl text-[#8C7B6B] italic">
            {lang === 'en'
              ? 'Thousands are already inside.'
              : 'Miles ya están dentro.'}
          </p>
          <p className="mt-4 text-[10px] tracking-[0.3em] uppercase text-[#8C7B6B]/60">
            {lang === 'en' ? 'No ads. No campaigns.' : 'Sin anuncios. Sin campañas.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}