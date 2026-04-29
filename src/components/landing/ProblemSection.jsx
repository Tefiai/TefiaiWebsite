import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    number: '15 min',
    label: 'Average time wasted every morning deciding what to wear.',
  },
  {
    number: '80%',
    label: 'Of your closet goes unworn. You wear the same 20% on repeat.',
  },
  {
    number: '1 in 3',
    label: 'Trips are overpacked. Packing is always a stressful guessing game.',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 sm:py-36 bg-[#FAF8F5]" aria-label="The Problem">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">The Problem</p>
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
              className="bg-[#F5F0E8] border border-[#E8E0D4] p-8 sm:p-10"
              style={{ borderRadius: '4px' }}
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