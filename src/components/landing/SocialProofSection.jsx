import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

const stats = [
  { value: '4,200+', label: 'Waitlist members' },
  { value: '100%', label: 'Organic growth' },
  { value: '$0', label: 'Spent on marketing' },
  { value: '∞', label: 'Built for everyday life' }
];

const testimonials = [
  {
    quote: "I literally stare at my closet for 15 minutes every morning. The idea that an AI could just tell me what to wear? Sign me up yesterday.",
    name: 'Ana R.',
    role: 'Marketing Director'
  },
  {
    quote: "I travel 3 weeks a month and always overpack. If AgentTefi can solve that alone, it's worth it.",
    name: 'David K.',
    role: 'Sales Executive'
  },
  {
    quote: "As a new mom, I have zero time for outfit planning. This is exactly what I need to feel like myself again.",
    name: 'Rachel M.',
    role: 'New Mom & Designer'
  }
];

export default function SocialProofSection() {
  return (
    <section className="py-20 sm:py-32 bg-[#FAF8F5]" id="proof">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>Early Believers</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            The movement is{' '}
            <span className="italic text-primary">already growing.</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 bg-white/60 rounded-2xl border border-border/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">{stat.value}</p>
              <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              className="p-8 bg-white/60 rounded-2xl border border-border/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-sm leading-relaxed text-foreground italic">
                "{t.quote}"
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-serif font-medium text-foreground">{t.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}