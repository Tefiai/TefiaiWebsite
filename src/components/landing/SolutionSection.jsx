import React from 'react';
import { motion } from 'framer-motion';

const features = [
  { num: '01', title: 'Wardrobe Scan', desc: 'Photograph everything. AI catalogs by color, fabric, occasion, season.' },
  { num: '02', title: 'Daily Intelligence', desc: 'Weather, calendar, mood — the perfect outfit chosen before you ask.' },
  { num: '03', title: 'Color Mastery', desc: 'The exact palette that makes your features come alive.' },
  { num: '04', title: 'Smart Packing', desc: 'Tell it your destination. Get a capsule wardrobe, instantly.' },
];

export default function SolutionSection() {
  return (
    <section className="py-28 sm:py-44 bg-[#1C1A17]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/70 mb-6">The Intelligence</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.08] mb-6">
              Meet your AI stylist.<br />
              <span className="italic text-white/38">It lives in your closet.</span>
            </h2>
            <p className="text-white/42 text-base leading-relaxed mb-12 max-w-md">
              AgentTefi digitizes your wardrobe, learns your style, reads your calendar, and tells you exactly what to wear — for every moment of your life.
            </p>
            <div className="space-y-7">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <span className="font-serif text-[#C4A882]/40 text-xs tracking-widest mt-0.5 w-5 flex-shrink-0">{f.num}</span>
                  <div className="border-t border-white/8 pt-4 flex-1">
                    <p className="text-white text-sm font-medium mb-1.5">{f.title}</p>
                    <p className="text-white/35 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phone mockup — blurred mystery UI */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-64">
              {/* Ambient glow */}
              <div className="absolute -inset-12 rounded-full opacity-20" style={{
                background: 'radial-gradient(circle, #C4A882 0%, transparent 70%)'
              }} />
              {/* Phone shell */}
              <div className="relative bg-[#0E0C09] rounded-[2.8rem] p-3.5 shadow-2xl border border-white/10">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#0E0C09] rounded-b-2xl z-10" />
                <div className="bg-[#151210] rounded-[2.2rem] overflow-hidden aspect-[9/19]">
                  <div className="p-6 h-full flex flex-col pt-8">
                    <p className="text-[#C4A882] text-[7px] tracking-[0.35em] uppercase mb-1">Good morning, Sofia</p>
                    <p className="text-white font-serif text-base leading-snug mb-6">Today's outfit<br />is ready.</p>

                    {/* Outfit cards — intentionally blurred to feel premium/mystery */}
                    <div className="grid grid-cols-2 gap-2 flex-1 mb-5">
                      {[
                        { label: 'Cream blazer', shade: 'bg-[#D4C4A8]' },
                        { label: 'Ivory trousers', shade: 'bg-[#E8E0D0]' },
                        { label: 'Silk blouse', shade: 'bg-[#C8B890]' },
                        { label: 'Tan loafers', shade: 'bg-[#B8956A]' },
                      ].map((item, i) => (
                        <div key={i} className="rounded-lg overflow-hidden flex flex-col" style={{ filter: i > 1 ? 'blur(1.5px)' : 'none', opacity: i > 1 ? 0.6 : 1 }}>
                          <div className={`${item.shade} flex-1 min-h-[44px]`} />
                          <div className="bg-white/5 px-2 py-1.5">
                            <p className="text-white/50 text-[8px] leading-tight">{item.label}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl py-2.5 text-center" style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}>
                      <p className="text-white text-[8px] tracking-[0.25em] uppercase">View Full Outfit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}