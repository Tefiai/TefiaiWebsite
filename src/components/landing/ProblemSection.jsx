import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Left: woman choosing outfit in bedroom, warm tones
// Right: woman in mirror getting dressed
const LEFT_IMG = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=90&fit=crop&crop=center';
const RIGHT_IMG = 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1200&q=90&fit=crop&crop=top';

export default function ProblemSection() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#0E0D0B]">
      {/* Split images with cinematic zoom */}
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative overflow-hidden">
          <motion.img
            src={LEFT_IMG}
            alt="Choosing outfit"
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
            style={{ opacity: 0.55 }}
          />
        </div>
        <div className="relative overflow-hidden">
          <motion.img
            src={RIGHT_IMG}
            alt="Getting dressed"
            className="absolute inset-0 w-full h-full object-cover object-top"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: 'easeOut', delay: 0.1 }}
            style={{ opacity: 0.55 }}
          />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/65 to-black/60" />
        {/* Center divider line */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-24 bg-white/10" />
      </div>

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '128px',
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24 text-center">
        <motion.p
          className="text-[9px] tracking-[0.45em] uppercase text-[#A8874A]/60 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          {lang === 'en' ? 'The reality' : 'La realidad'}
        </motion.p>
        <motion.p
          className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You don't need<br />more options.<br /><span className="text-[#A8874A]">You need clarity.</span></>
          ) : (
            <>No necesitas<br />más opciones.<br /><span className="text-[#A8874A]">Necesitas claridad.</span></>
          )}
        </motion.p>
      </div>
    </section>
  );
}