import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { number: '15 min', label: 'Average time wasted every morning deciding what to wear.' },
  { number: '80%', label: 'Of your closet goes unworn. You wear the same 20% on repeat.' },
  { number: '1 in 3', label: 'Trips are overpacked. Packing is always a stressful guessing game.' },
];

// Closet overflowing with clothes — clear decision fatigue visual
const BG_IMG = 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600&q=88&fit=crop&crop=center';

export default function ProblemSection() {
  return (
    <section className="relative py-28 sm:py-44 overflow-hidden bg-[#FAF8F5]">
      {/* Faint background closet image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={BG_IMG}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-[#FAF8F5]/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">The Problem</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight max-w-xl">
            Decision fatigue is real.<br />
            <span className="italic text-[#8B6F5E]">And it starts at your closet door.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
              className="bg-[#F5F0E8] border border-[#E8E0D4] p-8 sm:p-10 rounded-sm"
            >
              <p className="font-serif text-4xl sm:text-5xl text-[#2C2420] mb-4">{s.number}</p>
              <p className="text-[#8B6F5E] text-sm leading-relaxed">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}