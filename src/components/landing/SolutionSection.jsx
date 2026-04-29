import React from 'react';
import { motion } from 'framer-motion';

const features = [
  { icon: '📸', title: 'Instant Wardrobe Scan', desc: 'Snap a photo. AI catalogs every item in seconds.' },
  { icon: '🌤', title: 'Daily Outfit Intelligence', desc: 'Weather + calendar + mood = perfect outfit, every morning.' },
  { icon: '🎨', title: 'Color Analysis', desc: 'AI finds the exact shades that make you glow.' },
  { icon: '🧳', title: 'Smart Packing', desc: 'Tell it where you\'re going. Get a perfect packing list instantly.' },
];

export default function SolutionSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#2C2420]" aria-label="The Solution">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-6">The Solution</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
              Meet your AI stylist.<br />
              <span className="italic text-white/50">It lives in your closet.</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-10 max-w-md">
              AgentTefi digitizes your wardrobe, learns your style, reads your calendar and the weather, and tells you exactly what to wear — for every moment of your life.
            </p>

            <div className="space-y-6">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.12 }}
                  className="flex items-start gap-4"
                >
                  <span className="text-2xl mt-0.5 flex-shrink-0" role="img" aria-hidden="true">{f.icon}</span>
                  <div>
                    <p className="text-white text-sm font-medium mb-0.5">{f.title}</p>
                    <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-64 sm:w-72">
              <div className="bg-[#F5F0E8] rounded-[2.5rem] p-4 shadow-2xl border border-white/10">
                <div className="bg-[#2C2420] rounded-[2rem] overflow-hidden aspect-[9/19]">
                  <div className="p-5 h-full flex flex-col">
                    <div className="mb-5">
                      <p className="text-[#C4A882] text-[9px] tracking-[0.3em] uppercase mb-1">Good morning, Sofia</p>
                      <p className="text-white font-serif text-lg leading-tight">Today's outfit<br />is ready.</p>
                    </div>
                    <div className="flex-1 bg-[#F5F0E8]/10 rounded-xl p-3 mb-4">
                      <div className="grid grid-cols-2 gap-2 h-full">
                        {['Cream blazer', 'Navy trousers', 'White tee', 'Tan loafers'].map((item, i) => (
                          <div key={i} className="bg-white/8 rounded-lg p-2 flex items-end">
                            <p className="text-white/60 text-[9px] leading-tight">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#C4A882] rounded-xl p-3 text-center">
                      <p className="text-white text-[10px] tracking-[0.2em] uppercase">View Full Outfit</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-6 bg-[#C4A882]/10 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}