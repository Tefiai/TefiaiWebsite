import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const fragments = [
  { label: 'Monday 7:18 AM', note: 'Low energy · Meeting at 9', top: '8%', left: '5%', blur: 2.5, opacity: 0.45 },
  { label: 'Lisbon → NYC · 4 days', note: 'Formal + casual · Conference', top: '35%', left: '18%', blur: 0, opacity: 1 },
  { label: 'Thursday · Board', note: 'High performance · All day', top: '62%', left: '8%', blur: 1.5, opacity: 0.55 },
];

export default function MysteryUISection() {
  const { lang } = useLang();

  return (
    <section className="py-40 sm:py-60 bg-[#F5F2EC] overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-16 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug">
              {lang === 'en' ? (
                <>
                  You won't need to ask<br />
                  what to wear.<br />
                  <br />
                  <em className="italic text-[#A8874A]">It will already know.</em>
                </>
              ) : (
                <>
                  No tendrás que preguntarte<br />
                  qué ponerte.<br />
                  <br />
                  <em className="italic text-[#A8874A]">Ya lo sabrá.</em>
                </>
              )}
            </p>
          </motion.div>

          {/* Floating blurred interface fragments */}
          <div className="relative h-72 sm:h-96 lg:h-[420px]">
            {fragments.map((f, i) => (
              <motion.div
                key={i}
                className="absolute bg-white/60 backdrop-blur-sm border border-[#EDE8DF]/80 px-5 py-4"
                style={{
                  top: f.top,
                  left: f.left,
                  width: '78%',
                  filter: `blur(${f.blur}px)`,
                  opacity: f.opacity,
                  zIndex: f.blur === 0 ? 10 : 4,
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: f.opacity, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: i * 0.2 }}
              >
                <p className="text-[8px] tracking-[0.3em] uppercase text-[#8C7B6B] mb-2">{f.label}</p>
                <div className="h-[1px] w-full bg-[#EDE8DF] mb-3" />
                <p className="text-xs text-[#8C7B6B] font-light">{f.note}</p>
                <div className="mt-3 flex gap-2">
                  <div className="h-1.5 w-16 bg-[#EDE8DF] rounded-full" />
                  <div className="h-1.5 w-10 bg-[#A8874A]/30 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}