import React from 'react';
import { motion } from 'framer-motion';

// Using only 2 verified images with different crop params for visual variety
// All strictly closet/clothing world
const BASE_A = 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd';
const BASE_B = 'https://images.unsplash.com/photo-1732992132965-9435621795e8';

const personas = [
  {
    img: `${BASE_A}?w=500&q=80&auto=format&fit=crop&crop=top`,
    alt: 'Luxury dark closet — Sofia\'s wardrobe decision',
    name: 'Sofia, 34',
    quote: '"I have 10 minutes to get dressed and a closet full of maybes."',
  },
  {
    img: `${BASE_B}?w=500&q=80&auto=format&fit=crop&crop=left`,
    alt: 'Warm golden closet rail — Marcus\'s wardrobe',
    name: 'Marcus, 28',
    quote: '"I\'ve overpacked for every single trip I\'ve ever taken."',
  },
  {
    img: `${BASE_A}?w=500&q=80&auto=format&fit=crop&crop=entropy`,
    alt: 'Dark luxury closet — Elena\'s wardrobe',
    name: 'Elena, 52',
    quote: '"I need to look authoritative Monday and approachable Friday."',
  },
  {
    img: `${BASE_B}?w=500&q=80&auto=format&fit=crop&crop=right`,
    alt: 'Warm closet with hanging clothes — James\'s wardrobe',
    name: 'James, 22',
    quote: '"I want to dress better but I don\'t know where to start."',
  },
  {
    img: `${BASE_A}?w=500&q=80&auto=format&fit=crop&crop=bottom`,
    alt: 'Closet interior with real clothes — Priya\'s wardrobe',
    name: 'Priya, 41',
    quote: '"My wardrobe is expensive. I just don\'t know how to use it."',
  },
  {
    img: `${BASE_B}?w=500&q=80&auto=format&fit=crop&crop=entropy`,
    alt: 'Golden hour closet — Camila\'s wardrobe',
    name: 'Camila, 67',
    quote: '"I want to feel beautiful again. I just need someone to show me how."',
  },
];

export default function PersonaSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">For Everyone</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight max-w-xl">
            Built for real people<br />
            <span className="italic text-[#8B6F5E]">with real wardrobes.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {personas.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08 }}
              className="group relative overflow-hidden"
              style={{ borderRadius: '2px' }}
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <p className="text-[#C4A882] text-[8px] tracking-[0.2em] uppercase mb-1.5">{p.name}</p>
                <p className="text-white font-serif text-[10px] sm:text-xs leading-snug italic">{p.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}