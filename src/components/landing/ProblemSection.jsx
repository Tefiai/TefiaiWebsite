import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const problems = [
  {
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80&fit=crop',
    en: { title: 'Closet confusion', body: 'You have options.\nBut nothing feels right.' },
    es: { title: 'Confusión de clóset', body: 'Tienes opciones.\nPero nada se siente bien.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&fit=crop',
    en: { title: 'Time pressure', body: "You don't have time\nto think every day." },
    es: { title: 'Presión del tiempo', body: 'No tienes tiempo\npara pensar cada día.' },
  },
  {
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&fit=crop',
    en: { title: 'Travel stress', body: 'You either forget things…\nor bring everything.' },
    es: { title: 'Estrés al viajar', body: 'O olvidas cosas…\no llevas todo.' },
  },
];

export default function ProblemSection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-32 bg-[#F5F2EC]">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <motion.p
          className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {lang === 'en' ? 'Sound familiar?' : '¿Te suena familiar?'}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {problems.map((p, i) => {
            const d = lang === 'en' ? p.en : p.es;
            return (
              <motion.div
                key={i}
                className="group overflow-hidden"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.1, delay: i * 0.12 }}
              >
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img
                    src={p.img}
                    alt={d.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-white/50 mb-2">{d.title}</p>
                    <p className="font-serif text-xl text-white leading-snug whitespace-pre-line">{d.body}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}