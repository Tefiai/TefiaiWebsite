import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  label: { en: 'What We Do', es: 'Lo Que Hacemos', pt: 'O Que Fazemos' },
  intro: {
    en: 'We understand what works for you.',
    es: 'Entendemos lo que funciona para ti.',
    pt: 'Entendemos o que funciona para você.',
  },
  bullets: {
    en: ['Your body.', 'Your skin tone.', 'Your lifestyle.', 'Your presence.'],
    es: ['Tu cuerpo.', 'Tu tono de piel.', 'Tu estilo de vida.', 'Tu presencia.'],
    pt: ['Seu corpo.', 'Seu tom de pele.', 'Seu estilo de vida.', 'Sua presença.'],
  },
  close: {
    en: "So you don't have to figure it out every day.",
    es: 'Para que no tengas que pensarlo cada día.',
    pt: 'Para que você não precise pensar nisso todos os dias.',
  },
};

const SKIN_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/296d0f32c_b4_01_color_draping.jpg';

export default function WhatWeDo() {
  const { lang } = useLang();
  const bullets = copy.bullets[lang] ?? copy.bullets.en;

  return (
    <section className="bg-[#1C1A17] py-0 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[50vh] lg:min-h-full"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={SKIN_IMG}
            alt="Color draping — personal palette analysis"
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1A17]/60 hidden lg:block" />
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex items-center px-10 sm:px-16 py-20 sm:py-28"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-10">
              {copy.label[lang] ?? copy.label.en}
            </p>

            <p className="font-serif text-3xl sm:text-4xl text-white mb-8 leading-[1.1]">
              {copy.intro[lang] ?? copy.intro.en}
            </p>

            <div className="space-y-3 mb-10">
              {bullets.map((b, i) => (
                <motion.p
                  key={i}
                  className="font-serif text-2xl sm:text-3xl text-white/35 italic"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                >
                  {b}
                </motion.p>
              ))}
            </div>

            <p className="text-white/40 text-base leading-relaxed border-t border-white/10 pt-8">
              {copy.close[lang] ?? copy.close.en}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}