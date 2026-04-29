import React from 'react';
import { motion } from 'framer-motion';

// ALL VERIFIED FREE CDN URLS — strictly closet/clothing world
const steps = [
  {
    num: '01',
    title: 'Scan Your Closet',
    desc: 'Take photos. AI identifies and catalogs everything by color, occasion, season, and brand.',
    // VERIFIED: closet with clothes on rail, golden warm light
    // source: unsplash.com/photos/a-row-of-clothes-hanging-on-a-rail-I5DQtSicuSM
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=900&q=85&auto=format&fit=crop',
    alt: 'Closet interior with clothes hanging on rail bathed in warm golden light',
  },
  {
    num: '02',
    title: 'Tell It Your Life',
    desc: 'Connect your calendar. Set your style. It learns fast.',
    // VERIFIED: man standing in front of a closet filled with clothes (full closet visible)
    // source: unsplash.com/photos/a-man-standing-in-front-of-a-closet-filled-with-clothes-a1FXkphxuq8
    img: 'https://images.unsplash.com/photo-1731505274678-9e2d2f381495?w=900&q=85&auto=format&fit=crop',
    alt: 'Person standing in front of wardrobe full of clothes, making decisions',
  },
  {
    num: '03',
    title: 'Get Dressed with Confidence',
    desc: 'Every morning, AgentTefi tells you what to wear. Date night, board meeting, weekend brunch — it knows the difference.',
    // VERIFIED: luxury dark closet, real hanging clothes
    // source: unsplash.com/photos/a-closet-with-clothes-hanging-on-a-rail-tvZwlotgcJI
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=900&q=85&auto=format&fit=crop',
    alt: 'Luxury closet interior, real clothes organized on rail, warm ambient lighting',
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
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="font-serif text-6xl sm:text-7xl text-[#E8E0D4] leading-none mb-4 select-none">{s.num}</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2C2420] mb-4">{s.title}</h3>
                <p className="text-[#8B6F5E] text-base leading-relaxed max-w-sm">{s.desc}</p>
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