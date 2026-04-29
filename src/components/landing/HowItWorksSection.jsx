import React from 'react';
import { motion } from 'framer-motion';

// All images strictly in closet/wardrobe world
const steps = [
  {
    num: '01',
    title: 'Scan Your Closet',
    desc: 'Take photos. AI identifies and catalogs everything by color, occasion, season, and brand.',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=88&fit=crop&crop=center',
    alt: 'Close-up of clothes hanging on a wardrobe rail in neutral tones, organized and real',
  },
  {
    num: '02',
    title: 'Tell It Your Life',
    desc: 'Connect your calendar. Set your style. It learns fast.',
    img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=900&q=88&fit=crop&crop=center',
    alt: 'Bedroom wardrobe with clothes visible — lived-in, real, warm tones',
  },
  {
    num: '03',
    title: 'Get Dressed with Confidence',
    desc: 'Every morning, AgentTefi tells you what to wear. Date night, board meeting, weekend brunch — it knows the difference.',
    img: 'https://images.unsplash.com/photo-1483181957632-8bda974cbc91?w=900&q=88&fit=crop&crop=top',
    alt: 'Person leaving home in a clean, simple outfit — confident, natural light',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">How It Works</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight">
            From chaos to clarity<br />
            <span className="italic text-[#8B6F5E]">in 3 steps.</span>
          </h2>
        </motion.div>

        <div className="space-y-20 sm:space-y-28">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:[grid-template-columns:1fr_1fr]' : ''}`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="font-serif text-6xl sm:text-7xl text-[#E8E0D4] leading-none mb-4">{s.num}</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2C2420] mb-4">{s.title}</h3>
                <p className="text-[#8B6F5E] text-base leading-relaxed">{s.desc}</p>
              </div>
              <div className={`overflow-hidden rounded-sm ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.img
                  src={s.img}
                  alt={s.alt}
                  className="w-full aspect-[4/3] object-cover"
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}