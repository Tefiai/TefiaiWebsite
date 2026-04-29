import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function ShiftSection() {
  const { lang } = useLang();

  return (
    <section className="py-40 sm:py-60 bg-[#EDE8DF]">
      <div className="max-w-2xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug">
              <p>The problem was never<br />your wardrobe.</p>
              <br />
              <p className="text-[#8C7B6B]">
                It's that your life changes…<br />
                <span className="text-[#1C1A17]">and nothing else adapts with it.</span>
              </p>
            </div>
          ) : (
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug">
              <p>El problema nunca<br />fue tu ropa.</p>
              <br />
              <p className="text-[#8C7B6B]">
                Es que tu vida cambia…<br />
                <span className="text-[#1C1A17]">y nada más se adapta contigo.</span>
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}