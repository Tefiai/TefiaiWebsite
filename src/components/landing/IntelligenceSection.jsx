import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { Sparkles, Brain, Layers } from 'lucide-react';

const pillars = [
  {
    icon: Sparkles,
    title: '12-Season Color Analysis',
    description: 'Advanced color theory that goes beyond the basic four seasons to find your most flattering palette.'
  },
  {
    icon: Brain,
    title: 'Enclothed Cognition',
    description: 'The psychology of how clothing affects your confidence, performance, and how others perceive you.'
  },
  {
    icon: Layers,
    title: 'Capsule Wardrobe Intelligence',
    description: 'Maximize your outfits with fewer, better-coordinated pieces that all work together.'
  }
];

export default function IntelligenceSection() {
  return (
    <section className="py-20 sm:py-32 bg-foreground text-background" id="intelligence">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-accent mb-4">
            The Science of Style
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
            Powered by advanced personal{' '}
            <span className="italic text-accent">styling intelligence.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-background/60 max-w-2xl mx-auto">
            AgentTefi is built on Stephanie Saade's personal styling methodology, combining closet technology, color theory, body psychology, capsule wardrobe science, and luxury styling systems into one simple daily experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              className="p-8 rounded-2xl border border-background/10 hover:border-accent/30 transition-all duration-500 bg-background/5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                <pillar.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-background/60">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}