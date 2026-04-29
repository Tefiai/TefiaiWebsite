import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// ALL closet-world — clothes always visible, same warm palette
const features = [
  {
    // Clothes hanging on wardrobe rail — organized, neutral tones, close-up
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Wardrobe Scan', body: 'See everything you own — instantly.' },
    es: { label: 'Escaneo de clóset', body: 'Ve todo lo que tienes — al instante.' },
  },
  {
    // Outfit laid out — clothes flat on bed, ready to wear, morning light
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Daily Outfit', body: 'Know exactly what to wear.' },
    es: { label: 'Outfit diario', body: 'Sabe exactamente qué ponerte.' },
  },
  {
    // Open suitcase with wardrobe clothes — packing from closet, warm tones
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Smart Packing', body: 'Pack without guessing.' },
    es: { label: 'Empaque inteligente', body: 'Empaca sin adivinar.' },
  },
];

export default function FeaturesSection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-40 bg-[#F5F2EC] relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 sm:px-12 relative z-10">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="text-[9px] tracking-[0.45em] uppercase text-[#8C7B6B] mb-4">
            {lang === 'en' ? 'What it does' : 'Lo que hace'}
          </p>
          <p className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
            {lang === 'en' ? 'Built around your life.' : 'Construido alrededor de tu vida.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          {features.map((f, i) => {
            const d = lang === 'en' ? f.en : f.es;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.2, delay: i * 0.18 }}
              >
                <div className="overflow-hidden aspect-[3/4] mb-6 relative">
                  <motion.img
                    src={f.img}
                    alt={d.label}
                    className="w-full h-full object-cover object-center"
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: 'easeOut' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
                <p className="text-[9px] tracking-[0.35em] uppercase text-[#A8874A] mb-2.5">{d.label}</p>
                <p className="font-serif text-xl sm:text-2xl text-[#1C1A17] leading-snug">{d.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}