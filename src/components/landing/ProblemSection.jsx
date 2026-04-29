import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Real bedroom closet — slightly messy, clothes hanging, natural morning light
const CLOSET_IMG = 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1600&q=90&fit=crop&crop=center';

export default function ProblemSection() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#0E0D0B]">
      <motion.img
        src={CLOSET_IMG}
        alt="Standing in front of closet"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
        style={{ opacity: 0.45 }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24">
        <motion.p
          className="text-[9px] tracking-[0.45em] uppercase text-[#A8874A]/60 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          {lang === 'en' ? 'The reality' : 'La realidad'}
        </motion.p>
        <motion.p
          className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-xl"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You don't need<br />more options.<br /><span className="text-[#A8874A]">You need clarity.</span></>
          ) : (
            <>No necesitas<br />más opciones.<br /><span className="text-[#A8874A]">Necesitas claridad.</span></>
          )}
        </motion.p>
      </div>
    </section>
  );
}