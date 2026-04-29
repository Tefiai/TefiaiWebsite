import React from 'react';
import { motion } from 'framer-motion';

// VERIFIED FREE — luxury closet, clothes on rail, golden hour
const CLOSET_IMG = 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=1200&q=88&auto=format&fit=crop&crop=entropy';

const stats = [
  { number: '15 min', label: 'Average time wasted every morning deciding what to wear.' },
  { number: '80%', label: 'Of your closet goes unworn. You wear the same 20% on repeat.' },
  { number: '1 in 3', label: 'Trips are overpacked. Packing is always a stressful guessing game.' },
];

export default function ProblemSection() {
  return (
    <section className="py-28 sm:py-44 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Text + stats */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">The Problem</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2C2420] leading-tight">
                Decision fatigue is real.<br />
                <span className="italic text-[#8B6F5E]">And it starts at your closet door.</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.14 }}
                  className="bg-[#F5F0E8] border border-[#E8E0D4] px-7 py-6"
                  style={{ borderRadius: '2px' }}
                >
                  <p className="font-serif text-4xl text-[#2C2420] mb-2">{s.number}</p>
                  <p className="text-[#8B6F5E] text-sm leading-relaxed">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Closet image */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden"
            style={{ borderRadius: '2px' }}
          >
            <motion.img
              src={CLOSET_IMG}
              alt="Warm closet interior with clothes hanging on rail — the decision moment"
              className="w-full aspect-[3/4] object-cover object-center"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}