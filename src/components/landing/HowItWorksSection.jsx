import React from 'react';
import { motion } from 'framer-motion';

const IMG_A = 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=900&q=88&auto=format&fit=crop&crop=left';
const IMG_B = 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=900&q=88&auto=format&fit=crop&crop=right';
const IMG_C = 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=900&q=88&auto=format&fit=crop&crop=right';

const steps = [
  {
    num: '01',
    title: 'Scan Your Closet',
    desc: 'Take photos. AI identifies and catalogs everything — by color, occasion, season, and brand.',
    img: IMG_A,
    alt: 'Warm golden closet rail — beginning of wardrobe intelligence',
  },
  {
    num: '02',
    title: 'Tell It Your Life',
    desc: 'Connect your calendar. Set your style profile. AgentTefi learns what you need for every occasion.',
    img: IMG_B,
    alt: 'Luxury walk-in closet — personalizing your wardrobe AI',
  },
  {
    num: '03',
    title: 'Get Dressed With Confidence',
    desc: 'Every morning, AgentTefi tells you what to wear. Date night, board meeting, weekend brunch — it knows the difference.',
    img: IMG_C,
    alt: 'Organised wardrobe — clarity achieved every morning',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-28 sm:py-44 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mb-20 sm:mb-28"
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">How It Works</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.05] max-w-lg">
            From chaos to clarity<br />
            <span className="italic text-[#8B6F5E]">in 3 steps.</span>
          </h2>
        </motion.div>

        <div className="space-y-24 sm:space-y-32">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="font-serif text-[5rem] sm:text-[7rem] text-[#E8E0D4] leading-none mb-4 select-none -ml-1">{s.num}</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] mb-4">{s.title}</h3>
                <p className="text-[#8B6F5E] text-base leading-relaxed max-w-sm">{s.desc}</p>
              </div>
              <div className={`overflow-hidden ${i % 2 === 1 ? 'lg:order-1' : ''}`} style={{ borderRadius: '3px' }}>
                <motion.img
                  src={s.img}
                  alt={s.alt}
                  className="w-full aspect-[4/3] object-cover"
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}