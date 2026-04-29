import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

const personas = [
  {
    name: 'Sofia',
    role: 'Working Mom',
    pain: "\"I have 5 minutes to get dressed and I end up wearing the same 3 things.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/4dc0b70b5_generated_53c3274b.png'
  },
  {
    name: 'Marcus',
    role: 'Frequent Traveler',
    pain: "\"I always pack too much or forget something critical.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/01eb0ccc3_generated_e3351a18.png'
  },
  {
    name: 'Elena',
    role: 'Executive',
    pain: "\"I need to look polished every day but I'm exhausted by the effort.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/3c4a0ebf1_generated_8680d9aa.png'
  },
  {
    name: 'James',
    role: 'Student',
    pain: "\"I want to look good but I don't really know what goes together.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fc1db7204_generated_e72c6771.png'
  },
  {
    name: 'Priya',
    role: 'Entrepreneur',
    pain: "\"My wardrobe is all over the place. I buy things I never wear.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/d6389eb25_generated_51430dc4.png'
  },
  {
    name: 'Camila',
    role: 'Retiree',
    pain: "\"I have beautiful clothes but I've lost touch with how to style them.\"",
    image: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/371c8dd00_generated_6ea0c804.png'
  }
];

export default function PersonaSection() {
  return (
    <section className="py-20 sm:py-32 bg-background" id="who">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>For Everyone</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            Built for real people{' '}
            <span className="italic text-primary">with real wardrobes.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {personas.map((persona, i) => (
            <motion.div
              key={persona.name}
              className="group relative overflow-hidden rounded-2xl bg-white/60 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-center gap-4 p-6">
                <img
                  src={persona.image}
                  alt={`${persona.name}, ${persona.role}`}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="font-serif text-lg font-medium text-foreground">{persona.name}</h3>
                  <p className="text-xs font-medium tracking-wide uppercase text-primary">{persona.role}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <p className="text-sm italic leading-relaxed text-muted-foreground">
                  {persona.pain}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}