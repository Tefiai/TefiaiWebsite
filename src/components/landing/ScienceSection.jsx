import React from 'react';
import { motion } from 'framer-motion';

const pillars = [
  {
    icon: 'I',
    title: '12-Season Color Analysis',
    desc: 'Personalized palettes based on your skin undertone, eyes, and hair.',
  },
  {
    icon: 'II',
    title: 'Enclothed Cognition',
    desc: 'Science-backed styling that changes how you look AND how you think.',
  },
  {
    icon: 'III',
    title: 'Capsule Wardrobe Intelligence',
    desc: 'The 60-30-10 rule applied to your actual closet.',
  },
];

export default function ScienceSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#2C2420]" aria-label="The Science of Style">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">The Science of Style</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight mb-6">
            Powered by the world's most advanced<br />
            <span className="italic text-white/50">personal styling knowledge.</span>
          </h2>
          <p className="text-white/45 text-base leading-relaxed max-w-2xl">
            AgentTefi is built on the methodology of Stephanie Saade, the world authority in Closet Technology and Ultra-Luxury Styling. Her 23-module master framework covers advanced color theory, the 12-season color system, body psychology, and luxury fashion tech.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
              className="bg-white/5 border border-white/8 p-7"
              style={{ borderRadius: '4px' }}
            >
              <span className="font-serif text-[#C4A882]/50 text-2xl block mb-5">{p.icon}</span>
              <h3 className="text-white font-serif text-lg mb-3">{p.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}