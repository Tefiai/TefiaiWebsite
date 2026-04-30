import React from 'react';
import { motion } from 'framer-motion';

// Fullscreen cinematic moment — the decision at the wardrobe
const IMG = 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=2400&q=90&auto=format&fit=crop&crop=entropy';

export default function DecisionSection() {
  return (
    <section className="relative min-h-[80vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-[#1C1A17]">
      <motion.img
        src={IMG}
        alt="The decision moment — hand at the wardrobe, choosing what to wear"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(10,8,5,0.88) 0%, rgba(10,8,5,0.45) 55%, rgba(10,8,5,0.1) 100%)'
      }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      <div className="relative z-10 px-6 sm:px-16 max-w-2xl">
        <motion.p
          className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/65 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          The Moment
        </motion.p>
        <motion.h2
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] mb-6"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Every morning.<br />
          Same closet.<br />
          <span className="italic text-white/38">Same paralysis.</span>
        </motion.h2>
        <motion.p
          className="text-white/45 text-base leading-relaxed max-w-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          You're not indecisive. You're unsupported. There's a difference — and AgentTefi fixes it.
        </motion.p>
      </div>
    </section>
  );
}