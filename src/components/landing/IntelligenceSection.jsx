import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  label: { en: 'Intelligence', es: 'Inteligencia', pt: 'Inteligência' },
  heading: {
    en: 'AgentTefi learns you.',
    es: 'AgentTefi te aprende.',
    pt: 'O AgentTefi aprende você.',
  },
  bullets: {
    en: [
      'What fits your body.',
      'What enhances your features.',
      'What aligns with your life.',
    ],
    es: [
      'Qué funciona para tu cuerpo.',
      'Qué resalta tus rasgos.',
      'Qué encaja con tu vida.',
    ],
    pt: [
      'O que funciona para o seu corpo.',
      'O que valoriza seus traços.',
      'O que combina com sua vida.',
    ],
  },
  close: {
    en: 'And it evolves with you.',
    es: 'Y evoluciona contigo.',
    pt: 'E evolui com você.',
  },
};

const AI_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fe6e6f517_image_new_02_coffee_outfit.png';

export default function IntelligenceSection() {
  const { lang } = useLang();
  const bullets = copy.bullets[lang] ?? copy.bullets.en;

  return (
    <section className="bg-[#FAF8F5] py-32 sm:py-52 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-10">
              {copy.label[lang] ?? copy.label.en}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1A17] mb-8 leading-[1.06]">
              {copy.heading[lang] ?? copy.heading.en}
            </h2>
            <div className="space-y-3 mb-10">
              {bullets.map((b, i) => (
                <motion.p
                  key={i}
                  className="font-serif text-2xl sm:text-3xl text-[#1C1A17]/30 italic"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.12 }}
                >
                  {b}
                </motion.p>
              ))}
            </div>
            <p className="font-serif text-3xl sm:text-4xl text-[#1C1A17] leading-snug">
              {copy.close[lang] ?? copy.close.en}
            </p>
          </motion.div>

          {/* Image glimpse */}
          <motion.div
            className="relative overflow-hidden"
            style={{ borderRadius: '3px' }}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={AI_IMG}
              alt="AgentTefi intelligence — virtual try-on"
              className="w-full aspect-[3/4] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/30 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}