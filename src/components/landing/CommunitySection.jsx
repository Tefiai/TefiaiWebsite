import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const people = [
  {
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&fit=crop&crop=face',
    quote_en: '"I just want to feel confident again."',
    quote_es: '"Solo quiero volver a sentirme segura."',
  },
  {
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=face',
    quote_en: '"I don\'t have time to figure this out every day."',
    quote_es: '"No tengo tiempo para resolverlo cada día."',
  },
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&fit=crop&crop=face',
    quote_en: '"I want to look put together without thinking."',
    quote_es: '"Quiero verme bien sin tener que pensarlo."',
  },
  {
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&fit=crop&crop=face',
    quote_en: '"Some days I just need it handled."',
    quote_es: '"Algunos días solo necesito que esté resuelto."',
  },
];

export default function CommunitySection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-40 bg-[#1C1A17] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F2EC] leading-tight">
            {lang === 'en' ? (
              <>This isn't about clothes.<br /><span className="text-[#A8874A]">It's about how you show up.</span></>
            ) : (
              <>No se trata de ropa.<br /><span className="text-[#A8874A]">Se trata de cómo te presentas.</span></>
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {people.map((p, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 1, delay: i * 0.1 }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={p.img}
                  alt="Community member"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 p-4">
                <p className="font-serif text-sm text-white/80 italic leading-snug">
                  {lang === 'en' ? p.quote_en : p.quote_es}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}