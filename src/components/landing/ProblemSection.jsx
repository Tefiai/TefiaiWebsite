import React from 'react';
import { motion } from 'framer-motion';

// verified free closet images
const IMG_A = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/3672ccad8_b3_05_morning_floor_clothes.jpg';
const IMG_B = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/ecac58e15_b4_02_wrong_colors_wearing.jpg';

export default function ProblemSection() {
  return (
    <section className="bg-[#FAF8F5] py-28 sm:py-44 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-20 sm:mb-28"
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">The Problem</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.05] max-w-xl">
            You don't need<br />more clothes.<br />
            <span className="italic text-[#8B6F5E]">You need clarity.</span>
          </h2>
        </motion.div>

        {/* Two-image layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 relative overflow-hidden"
            style={{ borderRadius: '3px' }}
          >
            <motion.img
              src={IMG_A}
              alt="Warm closet rail — the overwhelming morning moment"
              className="w-full aspect-[4/3] lg:aspect-[16/10] object-cover"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
            <div className="absolute bottom-6 left-6">
              <p className="font-serif text-white text-xl sm:text-2xl italic" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
                "I know it's in there<br />somewhere."
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="relative overflow-hidden flex-1" style={{ borderRadius: '3px' }}>
              <motion.img
                src={IMG_B}
                alt="Luxury closet — decision fatigue moment"
                className="w-full h-full object-cover min-h-[220px]"
                initial={{ scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'easeOut' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-3">
              {[
                { num: '15 min', label: 'wasted every morning on outfit decisions.' },
                { num: '80%', label: 'of your closet goes unworn. Same 20% on repeat.' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.1 }}
                  className="bg-[#F5F0E8] border border-[#E8E0D4] px-6 py-5"
                  style={{ borderRadius: '3px' }}
                >
                  <p className="font-serif text-3xl text-[#1C1A17] mb-1">{s.num}</p>
                  <p className="text-[#8B6F5E] text-xs leading-relaxed">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}