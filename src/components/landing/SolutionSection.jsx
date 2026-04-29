import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const SOLUTION_IMG = 'https://images.unsplash.com/photo-1594938298603-c8148c4b4d8b?w=1600&q=85&fit=crop';

export default function SolutionSection() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <img
        src={SOLUTION_IMG}
        alt="Person confident and ready"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-xl">
            {lang === 'en' ? (
              <>Now imagine…<br /><em className="text-white/55 not-italic">never second-guessing again.</em></>
            ) : (
              <>Ahora imagina…<br /><em className="text-white/55 not-italic">no dudar nunca más.</em></>
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}