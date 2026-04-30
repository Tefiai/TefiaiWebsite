import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  label: { en: 'The Marketplace', es: 'El Marketplace', pt: 'O Marketplace' },
  lines: {
    en: [
      { text: "When you need something new,", italic: false },
      { text: "we don't just suggest it.", italic: false },
      { text: '', italic: false },
      { text: "We connect you directly to brands that fit you.", italic: false },
      { text: '', italic: false },
      { text: "Not trends.", italic: true },
      { text: "Not noise.", italic: true },
      { text: '', italic: false },
      { text: "What actually works for you.", italic: false },
    ],
    es: [
      { text: "Cuando necesitas algo nuevo,", italic: false },
      { text: "no solo lo sugerimos.", italic: false },
      { text: '', italic: false },
      { text: "Te conectamos directamente con marcas que encajan contigo.", italic: false },
      { text: '', italic: false },
      { text: "No tendencias.", italic: true },
      { text: "No ruido.", italic: true },
      { text: '', italic: false },
      { text: "Solo lo que realmente funciona para ti.", italic: false },
    ],
    pt: [
      { text: "Quando você precisa de algo novo,", italic: false },
      { text: "não apenas sugerimos.", italic: false },
      { text: '', italic: false },
      { text: "Conectamos você diretamente com marcas que combinam com você.", italic: false },
      { text: '', italic: false },
      { text: "Sem tendências.", italic: true },
      { text: "Sem ruído.", italic: true },
      { text: '', italic: false },
      { text: "Apenas o que realmente funciona para você.", italic: false },
    ],
  },
};

const BRANDS_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/8d3868fdf_b3_09_capsule_wardrobe_reveal.jpg';

export default function MarketplaceSection() {
  const { lang } = useLang();
  const lines = copy.lines[lang] ?? copy.lines.en;

  return (
    <section className="bg-[#1C1A17] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

        {/* Text */}
        <motion.div
          className="flex items-center px-10 sm:px-16 py-20 sm:py-28 order-2 lg:order-1"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-10">
              {copy.label[lang] ?? copy.label.en}
            </p>
            <div className="space-y-1">
              {lines.map((line, i) => {
                if (!line.text) return <div key={i} className="h-4" />;
                const isLast = line.text === lines.filter(l => l.text).slice(-1)[0]?.text;
                return (
                  <motion.p
                    key={i}
                    className={`font-serif leading-snug ${
                      isLast
                        ? 'text-2xl sm:text-3xl text-white'
                        : line.italic
                        ? 'text-2xl sm:text-3xl text-white/28 italic'
                        : 'text-2xl sm:text-3xl text-white/70'
                    }`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.07 }}
                  >
                    {line.text}
                  </motion.p>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[50vh] lg:min-h-full order-1 lg:order-2"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={BRANDS_IMG}
            alt="Capsule wardrobe — curated brand recommendations"
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#1C1A17]/40 hidden lg:block" />
        </motion.div>
      </div>
    </section>
  );
}