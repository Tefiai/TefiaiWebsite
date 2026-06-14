import React from 'react';
import { motion } from 'framer-motion';

// Subtle AI face-analysis overlay: corner brackets, scan line, floating data chips.
export default function ImageAnalysisOverlay({ labels = [], score }) {
  return (
    <>
      {/* corner brackets */}
      <div className="absolute inset-5 pointer-events-none">
        {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((p, i) => (
          <span key={i} className={`absolute w-7 h-7 border-[#F4EFE8]/80 ${p}`} />
        ))}
      </div>

      {/* scan line (CSS-animated so it doesn't block screenshot capture) */}
      <div className="absolute left-5 right-5 h-px bg-gradient-to-r from-transparent via-[#E7D3CB] to-transparent pointer-events-none animate-scan" />

      {/* floating data chips */}
      {labels.map((l, i) => (
        <motion.div
          key={l.k}
          initial={{ opacity: 0, x: i % 2 ? 14 : -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 + i * 0.18 }}
          className={`absolute ${l.pos} bg-[#F4EFE8]/92 backdrop-blur-md rounded-full pl-2.5 pr-4 py-1.5 flex items-center gap-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]`}
        >
          <span className="w-2 h-2 rounded-full bg-[#A8874A]" />
          <span className="text-[10px] tracking-[0.04em] text-[#5A5249]"><b className="text-[#211C18] font-semibold">{l.k}:</b> {l.v}</span>
        </motion.div>
      ))}

      {score != null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.1 }}
          className="absolute bottom-6 right-6 bg-[#211C18]/92 backdrop-blur-md rounded-2xl px-4 py-3 text-center"
        >
          <span className="block text-[9px] tracking-[0.18em] uppercase text-[#B89A6B]">Match Score</span>
          <span className="font-serif text-2xl text-[#E7D3CB]">{score}%</span>
        </motion.div>
      )}
    </>
  );
}
