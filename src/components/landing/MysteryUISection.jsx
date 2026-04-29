import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const PHONE_BG = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85&fit=crop&crop=center';

const glowCards = [
  { label: 'Mon · 7:14 AM', detail: 'Low energy · Meeting at 9', top: '8%', left: '5%', blur: 3, op: 0.4 },
  { label: 'Your outfit is ready', detail: 'Tailored to today', top: '32%', left: '14%', blur: 0, op: 1 },
  { label: 'Travel · NYC 4 days', detail: 'Packed intelligently', top: '64%', left: '6%', blur: 1.8, op: 0.5 },
];

export default function MysteryUISection() {
  const { lang } = useLang();

  return (
    <section className="py-24 sm:py-40 bg-[#0E0D0B] overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Phone blur with glow overlay */}
          <div className="relative h-[420px] sm:h-[520px] order-2 lg:order-1">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Phone silhouette */}
              <div className="relative w-48 sm:w-56 h-full">
                <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/8">
                  <img src={PHONE_BG} alt="App preview" className="w-full h-full object-cover" style={{ filter: 'blur(4px) brightness(0.4)' }} />
                </div>
                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-3xl" style={{ boxShadow: '0 0 80px 20px rgba(168,135,74,0.12)' }} />
              </div>
            </div>

            {/* Floating UI cards */}
            {glowCards.map((c, i) => (
              <motion.div
                key={i}
                className="absolute bg-white/8 backdrop-blur-md border border-white/10 px-4 py-3.5 rounded-xl"
                style={{ top: c.top, left: c.left, width: '72%', filter: `blur(${c.blur}px)`, opacity: c.op, zIndex: c.blur === 0 ? 10 : 4 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: c.op, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, delay: i * 0.2 }}
              >
                <p className="text-[8px] tracking-[0.3em] uppercase text-white/40 mb-1.5">{c.label}</p>
                <div className="h-[1px] w-full bg-white/8 mb-2" />
                <p className="text-xs text-white/60 font-light">{c.detail}</p>
                <div className="mt-2.5 flex gap-2">
                  <div className="h-1 w-12 bg-white/10 rounded-full" />
                  <div className="h-1 w-7 bg-[#A8874A]/40 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Text */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#A8874A]/60 mb-8">
              {lang === 'en' ? 'The intelligence' : 'La inteligencia'}
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F2EC] leading-snug">
              {lang === 'en' ? (
                <>It already knows<br />what works for you.</>
              ) : (
                <>Ya sabe lo que<br />funciona para ti.</>
              )}
            </p>
            <p className="mt-6 text-base text-[#F5F2EC]/40 font-light leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'Before you open your closet. Before you ask. It\'s already thinking.'
                : 'Antes de que abras tu clóset. Antes de preguntar. Ya está pensando.'}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}