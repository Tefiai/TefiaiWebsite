import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ icon: IconComponent, label, value, sub, color = '#C4A882', delay = 0 }) {
  const Icon = IconComponent;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#141210] border border-white/8 rounded-sm px-5 py-5 relative overflow-hidden group"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`, transform: 'translate(30%, -30%)' }}
      />

      <div className="flex items-start justify-between mb-3">
        <p className="text-[9px] tracking-[0.35em] uppercase text-white/30">{label}</p>
        {Icon && <Icon size={13} style={{ color }} className="opacity-60" />}
      </div>
      <p className="font-serif text-3xl sm:text-4xl text-white leading-none mb-1" style={{ color }}>
        {value}
      </p>
      {sub && <p className="text-white/25 text-[10px] mt-2">{sub}</p>}
    </motion.div>
  );
}