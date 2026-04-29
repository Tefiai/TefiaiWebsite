import React from 'react';
import { motion } from 'framer-motion';

// Real people in clothing/closet context — NOT random portraits
const personas = [
  {
    img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=85&fit=crop&crop=center',
    alt: 'Person choosing outfit from wardrobe — warm bedroom, real clothing',
    name: 'Sofia, 34',
    quote: '"I have 10 minutes to get dressed and a closet full of maybes."',
  },
  {
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=85&fit=crop&crop=center',
    alt: 'Overfull closet with too many clothes — relatable wardrobe overwhelm',
    name: 'Marcus, 28',
    quote: '"I\'ve overpacked for every single trip I\'ve ever taken."',
  },
  {
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=85&fit=crop&crop=center',
    alt: 'Clothes hanging on wardrobe rail in neutral warm tones',
    name: 'Elena, 52',
    quote: '"I need to look authoritative Monday and approachable Friday."',
  },
  {
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=600&q=85&fit=crop&crop=center',
    alt: 'Open suitcase on bed with clothes being selected from wardrobe',
    name: 'James, 22',
    quote: '"I want to dress better but I don\'t know where to start."',
  },
  {
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=85&fit=crop&crop=center',
    alt: 'Outfit laid flat on bed — clothes carefully selected and arranged',
    name: 'Priya, 41',
    quote: '"My wardrobe is expensive. I just don\'t know how to use it."',
  },
  {
    img: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=85&fit=crop&crop=center',
    alt: 'Curated wardrobe with neatly organized clothing items',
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
              className="group relative overflow-hidden rounded-sm"
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-transparent" />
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