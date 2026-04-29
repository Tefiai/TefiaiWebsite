import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const LEFT_IMG = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85&fit=crop&crop=center';
const RIGHT_IMG = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=85&fit=crop&crop=center';

export default function ProblemSection() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#0E0D0B]">
      {/* Split images */}
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative overflow-hidden">
          <img src={LEFT_IMG} alt="Closet confusion" className="absolute inset-0 w-full h-full object-cover object-center opacity-60" />
        </div>
        <div className="relative overflow-hidden">
          <img src={RIGHT_IMG} alt="Travel packing" className="absolute inset-0 w-full h-full object-cover object-center opacity-60" />
        </div>
        {/* Center vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/70 to-black/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24 text-center">
        <motion.p
          className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You don't need more options.<br /><span className="text-[#A8874A]">You need clarity.</span></>
          ) : (
            <>No necesitas más opciones.<br /><span className="text-[#A8874A]">Necesitas claridad.</span></>
          )}
        </motion.p>
      </div>
    </section>
  );
}