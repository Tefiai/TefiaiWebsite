import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const people = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&fit=crop&crop=faces',
    role_en: 'Working mom', role_es: 'Mamá trabajadora',
    quote_en: '"I don\'t have time to think every morning."',
    quote_es: '"No tengo tiempo de pensar cada mañana."',
  },
  {
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=faces',
    role_en: 'Young professional', role_es: 'Profesional joven',
    quote_en: '"I just want to feel confident again."',
    quote_es: '"Solo quiero volver a sentirme seguro."',
  },
  {
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&fit=crop&crop=faces',
    role_en: 'Entrepreneur', role_es: 'Emprendedora',
    quote_en: '"I want to look put together without thinking."',
    quote_es: '"Quiero verme bien sin tener que pensarlo."',
  },
  {
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&fit=crop&crop=faces',
    role_en: 'Frequent traveler', role_es: 'Viajero frecuente',
    quote_en: '"I overpack every single time."',
    quote_es: '"Siempre llevo demasiado equipaje."',
  },
  {
    img: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80&fit=crop&crop=faces',
    role_en: 'Executive', role_es: 'Ejecutiva',
    quote_en: '"Some days I just need it handled."',
    quote_es: '"Algunos días solo necesito que esté resuelto."',
  },
];

export default function CommunitySection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-36 bg-[#F5F2EC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <motion.div
          className="mb-14 max-w-2xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-tight">
            {lang === 'en' ? (
              <>This isn't about clothes.<br /><em className="not-italic text-[#8C7B6B]">It's about how you show up.</em></>
            ) : (
              <>No se trata de ropa.<br /><em className="not-italic text-[#8C7B6B]">Se trata de cómo te presentas.</em></>
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {people.map((p, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 1, delay: i * 0.08 }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={p.img}
                  alt={lang === 'en' ? p.role_en : p.role_es}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-[9px] tracking-[0.25em] uppercase text-white/45 mb-1.5">
                  {lang === 'en' ? p.role_en : p.role_es}
                </p>
                <p className="font-serif text-sm text-white leading-snug italic">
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