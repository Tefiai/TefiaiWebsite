import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const fragments = [
  { label: 'Mon · 7:14 AM', detail: 'Low energy · Meeting at 9', top: '6%', left: '4%', blur: 3, opacity: 0.4 },
  { label: 'Lisbon → NYC · 4 days', detail: 'Formal + casual · Conference', top: '30%', left: '16%', blur: 0, opacity: 1 },
  { label: 'Thu · Board presentation', detail: 'High performance · All day', top: '60%', left: '6%', blur: 1.5, opacity: 0.55 },
];

export default function MysteryUISection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC] overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-8">
              {lang === 'en' ? 'The intelligence' : 'La inteligencia'}
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug">
              {lang === 'en' ? (
                <>You won't need to ask<br />what to wear.<br /><br /><em className="italic text-[#A8874A]">It will already know.</em></>
              ) : (
                <>No tendrás que preguntarte<br />qué ponerte.<br /><br /><em className="italic text-[#A8874A]">Ya lo sabrá.</em></>
              )}
            </p>
          </motion.div>

          {/* Floating blurred UI fragments */}
          <div className="relative h-80 sm:h-[420px]">
            {fragments.map((f, i) => (
              <motion.div
                key={i}
                className="absolute bg-white/65 backdrop-blur-sm border border-[#EDE8DF] px-5 py-4 shadow-sm"
                style={{
                  top: f.top, left: f.left, width: '80%',
                  filter: `blur(${f.blur}px)`,
                  opacity: f.opacity,
                  zIndex: f.blur === 0 ? 10 : 4,
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: f.opacity, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, delay: i * 0.2 }}
              >
                <p className="text-[8px] tracking-[0.3em] uppercase text-[#8C7B6B] mb-2">{f.label}</p>
                <div className="h-[1px] w-full bg-[#EDE8DF] mb-3" />
                <p className="text-xs text-[#8C7B6B] font-light">{f.detail}</p>
                <div className="mt-3 flex gap-2">
                  <div className="h-1.5 w-14 bg-[#EDE8DF] rounded-full" />
                  <div className="h-1.5 w-8 bg-[#A8874A]/30 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}