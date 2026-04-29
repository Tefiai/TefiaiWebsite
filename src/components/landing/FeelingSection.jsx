import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function FeelingSection() {
  const { lang } = useLang();

  const en = (
    <>
      <p>You've felt it.</p>
      <br />
      <p>Standing in front of a full closet…<br />with nothing to wear.</p>
      <br />
      <p>Not because you don't have options.<br />
        <em className="italic text-[#8C7B6B]">But because nothing feels clear.</em>
      </p>
    </>
  );

  const es = (
    <>
      <p>Lo has sentido.</p>
      <br />
      <p>Parado frente a un clóset lleno…<br />sin nada que ponerte.</p>
      <br />
      <p>No porque no tengas opciones.<br />
        <em className="italic text-[#8C7B6B]">Sino porque nada se siente claro.</em>
      </p>
    </>
  );

  return (
    <section className="py-40 sm:py-60 bg-[#F5F2EC]">
      <div className="max-w-2xl mx-auto px-8 sm:px-12">
        <motion.div
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? en : es}
        </motion.div>
      </div>
    </section>
  );
}