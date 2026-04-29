import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { num: '4,200+', label: 'Waitlist Members' },
  { num: '100%', label: 'Organic Growth' },
  { num: '$0', label: 'Marketing Spend' },
  { num: '35%', label: 'Frequent Travelers' },
];

const testimonials = [
  {
    quote: "I've tried every styling app. None of them actually know my closet. AgentTefi is the first one that feels like it gets me.",
    author: 'Valentina R.',
    location: 'Miami',
  },
  {
    quote: "The color analysis alone changed how I shop. I stopped buying things that don't work for me.",
    author: 'Daniel K.',
    location: 'New York',
  },
  {
    quote: "I travel 3 weeks a month. The packing feature is going to save my sanity.",
    author: 'Aisha M.',
    location: 'London',
  },
];

export default function SocialProofSection() {
  return (
    <section className="py-24 sm:py-40 bg-[#FAF8F5]" aria-label="Early Believers">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-5">Early Believers</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20 overflow-x-auto">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="text-center py-8 px-4 bg-[#F5F0E8] border border-[#E8E0D4]"
              style={{ borderRadius: '4px' }}
            >
              <p className="font-serif text-4xl sm:text-5xl text-[#2C2420] mb-2">{s.num}</p>
              <p className="text-[#8B6F5E] text-xs tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-[#E8E0D4] p-7 sm:p-8 transition-shadow duration-300 hover:shadow-lg"
              style={{ borderRadius: '4px' }}
            >
              <p className="font-serif text-base sm:text-lg text-[#2C2420] leading-relaxed italic mb-6">
                "{t.quote}"
              </p>
              <div className="border-t border-[#E8E0D4] pt-4">
                <p className="text-[#2C2420] text-sm font-medium">— {t.author}</p>
                <p className="text-[#8B6F5E] text-xs">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}