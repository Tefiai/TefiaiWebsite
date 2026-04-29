import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Candid real people — diverse, different body types, not posed
const people = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=88&fit=crop&crop=top',
    role_en: 'Working mom', role_es: 'Mamá trabajadora',
    quote_en: '"I don\'t have time to think every morning."',
    quote_es: '"No tengo tiempo de pensar cada mañana."',
  },
  {
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=88&fit=crop&crop=faces',
    role_en: 'Style-conscious man', role_es: 'Hombre consciente del estilo',
    quote_en: '"I want to look sharp without the effort."',
    quote_es: '"Quiero verme impecable sin tanto esfuerzo."',
  },
  {
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&q=88&fit=crop&crop=faces',
    role_en: 'Entrepreneur', role_es: 'Emprendedora',
    quote_en: '"I want to look put together without thinking."',
    quote_es: '"Quiero verme bien sin tener que pensarlo."',
  },
  {
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=88&fit=crop&crop=faces',
    role_en: 'Young professional', role_es: 'Profesional joven',
    quote_en: '"I just want to feel confident again."',
    quote_es: '"Solo quiero volver a sentirme seguro."',
  },
  {
    img: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=700&q=88&fit=crop&crop=faces',
    role_en: 'Traveler', role_es: 'Viajera',
    quote_en: '"I overpack every single time."',
    quote_es: '"Siempre llevo demasiado equipaje."',
  },
  {
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=700&q=88&fit=crop&crop=faces',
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
          transition={{ duration: 1.4 }}
        >
          <p className="text-[9px] tracking-[0.4em] uppercase text-[#8C7B6B] mb-6">
            {lang === 'en' ? 'The community' : 'La comunidad'}
          </p>
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-tight">
            {lang === 'en' ? (
              <>This isn't about clothes.<br /><span className="text-[#8C7B6B] italic">It's about how you show up.</span></>
            ) : (
              <>No se trata de ropa.<br /><span className="text-[#8C7B6B] italic">Se trata de cómo te presentas.</span></>
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {people.map((p, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 1.1, delay: i * 0.07 }}
            >
              <div className="aspect-[2/3] overflow-hidden relative">
                <motion.img
                  src={p.img}
                  alt={lang === 'en' ? p.role_en : p.role_es}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3.5">
                <p className="text-[8px] tracking-[0.25em] uppercase text-[#A8874A]/70 mb-1.5">
                  {lang === 'en' ? p.role_en : p.role_es}
                </p>
                <p className="font-serif text-xs text-white leading-snug italic">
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