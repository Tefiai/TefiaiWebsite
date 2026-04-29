import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const features = [
  {
    img: 'https://images.unsplash.com/photo-1558171813-a95e81990f7b?w=800&q=80&fit=crop&crop=center',
    en: { label: 'Wardrobe Scan', body: 'See everything you own — instantly.' },
    es: { label: 'Escaneo de clóset', body: 'Ve todo lo que tienes — al instante.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80&fit=crop&crop=center',
    en: { label: 'Daily Outfit', body: 'Know exactly what to wear.' },
    es: { label: 'Outfit diario', body: 'Sabe exactamente qué ponerte.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&fit=crop&crop=center',
    en: { label: 'Smart Packing', body: 'Pack without guessing.' },
    es: { label: 'Empaque inteligente', body: 'Empaca sin adivinar.' },
  },
];

export default function FeaturesSection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-40 bg-[#F5F2EC]">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <motion.p
          className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6B] mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {lang === 'en' ? 'What it does' : 'Lo que hace'}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const d = lang === 'en' ? f.en : f.es;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.1, delay: i * 0.15 }}
              >
                <div className="overflow-hidden aspect-[4/3] mb-6">
                  <img
                    src={f.img}
                    alt={d.label}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6B] mb-2">{d.label}</p>
                <p className="font-serif text-xl sm:text-2xl text-[#1C1A17] leading-snug">{d.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}