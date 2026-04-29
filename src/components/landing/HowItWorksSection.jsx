import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Scan Your Closet',
    desc: 'Take photos. AI identifies and catalogs everything by color, occasion, season, and brand.',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=88&fit=crop&crop=center',
    alt: 'Organized wardrobe rail with neutral toned clothing hanging neatly',
  },
  {
    num: '02',
    title: 'Tell It Your Life',
    desc: 'Connect your calendar. Set your style. It learns fast.',
    img: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=88&fit=crop&crop=center',
    alt: 'Close-up of clothing items in a well-organized wardrobe',
  },
  {
    num: '03',
    title: 'Get Dressed with Confidence',
    desc: 'Every morning, AgentTefi tells you what to wear. Date night, board meeting, weekend brunch — it knows the difference.',
    img: 'https://images.unsplash.com/photo-1483181957632-8bda974cbc91?w=800&q=88&fit=crop&crop=top',
    alt: 'Person leaving home in a clean, simple outfit with natural confidence',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#FAF8F5]" aria-label="How It Works">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">How It Works</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight">
            From chaos to clarity<br />
            <span className="italic text-[#8B6F5E]">in 3 steps.</span>
          </h2>
        </motion.div>

        <div className="space-y-16 sm:space-y-24">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
            >
              <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                <p className="font-serif text-6xl sm:text-7xl text-[#E8E0D4] leading-none mb-4">{s.num}</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2C2420] mb-4">{s.title}</h3>
                <p className="text-[#8B6F5E] text-base leading-relaxed">{s.desc}</p>
              </div>
              <div className={`overflow-hidden ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`} style={{ borderRadius: '4px' }}>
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