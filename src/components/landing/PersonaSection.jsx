import React from 'react';
import { motion } from 'framer-motion';

const personas = [
  {
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=85&fit=crop&crop=faces',
    alt: 'Sofia, a woman in her 30s with a natural, warm expression',
    name: 'Sofia, 34',
    quote: '"I have 10 minutes to get dressed and a closet full of maybes."',
  },
  {
    img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&q=85&fit=crop&crop=faces',
    alt: 'Marcus, a young man with a genuine relaxed expression',
    name: 'Marcus, 28',
    quote: '"I\'ve overpacked for every single trip I\'ve ever taken."',
  },
  {
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=85&fit=crop&crop=faces',
    alt: 'Elena, a woman in her 50s with a composed, natural look',
    name: 'Elena, 52',
    quote: '"I need to look authoritative Monday and approachable Friday."',
  },
  {
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=85&fit=crop&crop=faces',
    alt: 'James, a young man with a candid, friendly expression',
    name: 'James, 22',
    quote: '"I want to dress better but I don\'t know where to start."',
  },
  {
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85&fit=crop&crop=faces',
    alt: 'Priya, a woman in her 40s with a warm, candid expression',
    name: 'Priya, 41',
    quote: '"My wardrobe is expensive. I just don\'t know how to use it."',
  },
  {
    img: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=85&fit=crop&crop=faces',
    alt: 'Camila, an older woman with a warm, genuine smile',
    name: 'Camila, 67',
    quote: '"I want to feel beautiful again. I just need someone to show me how."',
  },
];

export default function PersonaSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#F5F0E8]" aria-label="For Everyone">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">For Everyone</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight max-w-xl">
            Built for real people<br />
            <span className="italic text-[#8B6F5E]">with real wardrobes.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {personas.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08 }}
              className="group relative overflow-hidden cursor-default"
              style={{ borderRadius: '4px' }}
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <p className="text-[#C4A882] text-[8px] tracking-[0.2em] uppercase mb-1.5">{p.name}</p>
                <p className="text-white font-serif text-[11px] sm:text-xs leading-snug italic">{p.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}