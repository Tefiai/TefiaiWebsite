import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const people = [
  {
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=88&auto=format&fit=crop&crop=center',
    role_en: 'Working Mom', role_es: 'Mamá trabajadora',
    quote_en: '"I just want it to be easy."',
    quote_es: '"Solo quiero que sea fácil."',
  },
  {
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=700&q=88&auto=format&fit=crop&crop=center',
    role_en: 'Traveler', role_es: 'Viajera',
    quote_en: '"I overpack every single time."',
    quote_es: '"Siempre llevo demasiado equipaje."',
  },
  {
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=700&q=88&auto=format&fit=crop&crop=left',
    role_en: 'Entrepreneur', role_es: 'Emprendedora',
    quote_en: '"I don\'t have time every morning."',
    quote_es: '"No tengo tiempo cada mañana."',
  },
  {
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=700&q=88&auto=format&fit=crop&crop=right',
    role_en: 'Young Professional', role_es: 'Profesional joven',
    quote_en: '"I want to feel confident again."',
    quote_es: '"Quiero volver a sentirme segura."',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=88&auto=format&fit=crop&crop=center',
    role_en: 'Executive', role_es: 'Ejecutiva',
    quote_en: '"Some days I just need it handled."',
    quote_es: '"Algunos días solo necesito que esté resuelto."',
  },
];

export default function CommunitySection() {
  const { lang } = useLang();

  return (
    <section className="py-28 sm:py-44 bg-[#F5F0E8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <motion.div
          className="mb-16 sm:mb-20 max-w-2xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3 }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">
            {lang === 'en' ? 'The Community' : 'La Comunidad'}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.05]">
            {lang === 'en' ? (
              <>Real people.<br /><span className="italic text-[#8B6F5E]">Real problems.</span></>
            ) : (
              <>Personas reales.<br /><span className="italic text-[#8B6F5E]">Problemas reales.</span></>
            )}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {people.map((p, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden cursor-default"
              style={{ borderRadius: '3px' }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 1.1, delay: i * 0.08 }}
            >
              <div className="aspect-[2/3] overflow-hidden">
                <motion.img
                  src={p.img}
                  alt={lang === 'en' ? p.role_en : p.role_es}
                  className="w-full h-full object-cover object-center"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-[#C4A882] text-[7px] tracking-[0.3em] uppercase mb-2">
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