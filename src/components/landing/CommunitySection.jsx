import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// People WITH their clothes/closet context — not just portraits
const people = [
  {
    // Woman browsing clothes on rail — choosing outfit from wardrobe
    img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=700&q=88&fit=crop&crop=center',
    role_en: 'Working mom', role_es: 'Mamá trabajadora',
    quote_en: '"I don\'t have time to think every morning."',
    quote_es: '"No tengo tiempo de pensar cada mañana."',
  },
  {
    // Man organizing clothes — closet context, real home
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=700&q=88&fit=crop&crop=center',
    role_en: 'Style-conscious man', role_es: 'Hombre consciente del estilo',
    quote_en: '"I want to look sharp without the effort."',
    quote_es: '"Quiero verme impecable sin tanto esfuerzo."',
  },
  {
    // Woman with hangers — holding up clothes, deciding
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=88&fit=crop&crop=center',
    role_en: 'Entrepreneur', role_es: 'Emprendedora',
    quote_en: '"I want to look put together without thinking."',
    quote_es: '"Quiero verme bien sin tener que pensarlo."',
  },
  {
    // Clothes laid on bed — outfit selection, real bedroom
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=88&fit=crop&crop=center',
    role_en: 'Young professional', role_es: 'Profesional joven',
    quote_en: '"I just want to feel confident again."',
    quote_es: '"Solo quiero volver a sentirme seguro."',
  },
  {
    // Suitcase packing with wardrobe clothes — travel context
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=700&q=88&fit=crop&crop=center',
    role_en: 'Traveler', role_es: 'Viajera',
    quote_en: '"I overpack every single time."',
    quote_es: '"Siempre llevo demasiado equipaje."',
  },
  {
    // Closet rail close-up — curated wardrobe, warm tones
    img: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=700&q=88&fit=crop&crop=center',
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