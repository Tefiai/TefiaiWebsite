import React from 'react';
import { motion } from 'framer-motion';

const pillars = [
  {
    roman: 'I',
    title: '12-Season Color Analysis',
    desc: 'Personalized palettes built on your undertone, eyes, and hair — not generic seasons.',
  },
  {
    roman: 'II',
    title: 'Enclothed Cognition',
    desc: 'Science-backed styling that changes how you look and how you feel walking into a room.',
  },
  {
    roman: 'III',
    title: 'Capsule Wardrobe Intelligence',
    desc: 'The 60-30-10 rule applied to your actual closet, not a magazine fantasy.',
  },
];

export default function ScienceSection() {
  return (
    <section className="py-28 sm:py-44 bg-[#1C1A17]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/70 mb-6">The Methodology</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.06] max-w-xl mb-6">
            Built on the world's most advanced<br />
            <span className="italic text-white/38">personal styling knowledge.</span>
          </h2>
          <p className="text-white/38 text-base leading-relaxed max-w-2xl">
            AgentTefi is built on the methodology of Stephanie Saade — world authority in Closet Technology and Ultra-Luxury Styling. Her 23-module master framework covers advanced color theory, body psychology, and luxury fashion intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/6">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.14 }}
              className="bg-[#1C1A17] px-8 py-10"
            >
              <span className="font-serif text-[#C4A882]/35 text-3xl block mb-7">{p.roman}</span>
              <h3 className="text-white font-serif text-xl mb-4">{p.title}</h3>
              <p className="text-white/38 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}