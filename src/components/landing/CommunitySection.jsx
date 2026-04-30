import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const people = [
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/52da4e199_b5_01_man_closet_crisis.jpg',
    role_en: 'The Executive', role_es: 'El Ejecutivo',
    quote_en: '"Every morning I stand there and nothing clicks."',
    quote_es: '"Cada mañana me quedo parado y nada encaja."',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/073f798dc_b2_07_girls_trip_packing.jpg',
    role_en: 'The Traveler', role_es: 'La Viajera',
    quote_en: '"I overpack every single time."',
    quote_es: '"Siempre llevo demasiado equipaje."',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/74d88ed9d_img6d_community_woman_morning.jpg',
    role_en: 'The Working Mom', role_es: 'La Mamá Trabajadora',
    quote_en: '"I just want mornings to be simple."',
    quote_es: '"Solo quiero que las mañanas sean simples."',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/a4e75ca46_b5_08_couple_styling.jpg',
    role_en: 'The Couple', role_es: 'La Pareja',
    quote_en: '"We want to look effortlessly put-together."',
    quote_es: '"Queremos vernos impecables sin esfuerzo."',
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/781378af3_b5_05_closet_full_nothing_wear.jpg',
    role_en: 'The Frustrated One', role_es: 'La Frustrada',
    quote_en: '"Full closet. Empty confidence."',
    quote_es: '"Clóset lleno. Confianza vacía."',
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
              <>Real people.<br /><span className="italic text-[#8B6F5E]">Real closets.</span></>
            ) : (
              <>Personas reales.<br /><span className="italic text-[#8B6F5E]">Clósets reales.</span></>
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