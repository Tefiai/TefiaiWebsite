import React from 'react';
import { motion } from 'framer-motion';

const BASE_A = 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd';
const BASE_B = 'https://images.unsplash.com/photo-1732992132965-9435621795e8';

const personas = [
  {
    img: `${BASE_B}?w=600&q=82&auto=format&fit=crop&crop=left`,
    role: 'The Working Mom',
    quote: '"10 minutes to get dressed. A closet full of maybes."',
  },
  {
    img: `${BASE_A}?w=600&q=82&auto=format&fit=crop&crop=top`,
    role: 'The Traveler',
    quote: '"I\'ve overpacked for every single trip I\'ve ever taken."',
  },
  {
    img: `${BASE_B}?w=600&q=82&auto=format&fit=crop&crop=right`,
    role: 'The Executive',
    quote: '"Authoritative Monday. Approachable Friday. How?"',
  },
  {
    img: `${BASE_A}?w=600&q=82&auto=format&fit=crop&crop=entropy`,
    role: 'The Creative',
    quote: '"I want to dress better. I just don\'t know where to start."',
  },
];

export default function PersonaSection() {
  return (
    <section className="py-28 sm:py-44 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">For Everyone</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.05] max-w-lg">
            Built for real people<br />
            <span className="italic text-[#8B6F5E]">with real wardrobes.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {personas.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.1 }}
              className="group relative overflow-hidden cursor-default"
              style={{ borderRadius: '3px' }}
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.role}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <p className="text-[#C4A882] text-[8px] tracking-[0.3em] uppercase mb-2">{p.role}</p>
                <p className="text-white font-serif text-xs sm:text-sm leading-snug italic">{p.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}