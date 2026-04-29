import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function SocialProofSection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-36 bg-[#EDE8DF]">
      <div className="max-w-5xl mx-auto px-8 sm:px-12">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#1C1A17]">
            4,200+
          </p>
          <div className="max-w-xs">
            <p className="font-serif text-xl sm:text-2xl text-[#8C7B6B] italic">
              {lang === 'en' ? '"Thousands already inside."' : '"Miles ya dentro."'}
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8C7B6B] mt-3">
              {lang === 'en' ? 'Organic. No marketing.' : 'Orgánico. Sin marketing.'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}