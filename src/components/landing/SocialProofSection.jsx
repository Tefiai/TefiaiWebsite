import React from 'react';
import { motion } from 'framer-motion';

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
    <section className="py-28 sm:py-44 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">Early Believers</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1A17] leading-[1.05] max-w-md">
            People who've been waiting<br />
            <span className="italic text-[#8B6F5E]">for exactly this.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.12 }}
              className="border border-[#E8E0D4] bg-white px-8 py-9"
              style={{ borderRadius: '3px' }}
            >
              {/* Quote mark */}
              <p className="font-serif text-5xl text-[#E8E0D4] leading-none mb-4 -ml-1">"</p>
              <p className="font-serif text-lg text-[#1C1A17] leading-relaxed mb-8">
                {t.quote}
              </p>
              <div className="border-t border-[#E8E0D4] pt-5">
                <p className="text-[#1C1A17] text-sm font-medium">— {t.author}</p>
                <p className="text-[#8B6F5E] text-xs mt-0.5">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}