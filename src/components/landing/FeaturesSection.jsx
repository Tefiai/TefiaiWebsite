import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Editorial fashion — warm tones, luxury wardrobe, styled outfits
const features = [
  {
    img: 'https://images.unsplash.com/photo-1558171813-a95e81990f7b?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Wardrobe Scan', body: 'See everything you own — instantly.' },
    es: { label: 'Escaneo de clóset', body: 'Ve todo lo que tienes — al instante.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Daily Outfit', body: 'Know exactly what to wear.' },
    es: { label: 'Outfit diario', body: 'Sabe exactamente qué ponerte.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=1000&q=88&fit=crop&crop=center',
    en: { label: 'Smart Packing', body: 'Pack without guessing.' },
    es: { label: 'Empaque inteligente', body: 'Empaca sin adivinar.' },
  },
];

export default function FeaturesSection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-40 bg-[#F5F2EC] relative overflow-hidden">
      {/* Subtle logo watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.025] pointer-events-none">
        <img
          src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/4f72cc94c_agenttefi_logo_4.png"
          alt=""
          className="w-96 object-contain"
        />
      </div>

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