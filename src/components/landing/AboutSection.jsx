import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function AboutSection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#EDE8DF]">
      <div className="max-w-3xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug">
            {lang === 'en'
              ? 'Built by people who lived the problem.'
              : 'Construido por personas que vivieron el problema.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}