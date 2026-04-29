import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function AboutSection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC]">
      <div className="max-w-5xl mx-auto px-8 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-8">
              {lang === 'en' ? 'Who we are' : 'Quiénes somos'}
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-tight">
              {lang === 'en'
                ? 'Built by people who lived the problem.'
                : 'Construido por personas que vivieron el problema.'
              }
            </p>
          </motion.div>
          <motion.div
            className="flex flex-col justify-end"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <p className="text-base sm:text-lg text-[#8C7B6B] font-light leading-relaxed">
              {lang === 'en'
                ? 'From fitness, performance, and real life.\nWe built AgentFit because we needed it.'
                : 'Del fitness, el rendimiento y la vida real.\nConstruimos AgentFit porque lo necesitábamos.'
              }
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}