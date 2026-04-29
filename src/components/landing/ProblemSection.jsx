import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { Clock, Eye, Briefcase } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Decision Fatigue',
    description: "You own more clothes than ever, yet stand there thinking, \"I have nothing to wear.\""
  },
  {
    icon: Eye,
    title: 'Wardrobe Blindness',
    description: "Most of your closet is invisible to you. You wear the same pieces on repeat."
  },
  {
    icon: Briefcase,
    title: 'Travel Anxiety',
    description: "Packing becomes a guessing game. You forget something — or bring everything."
  }
];

export default function ProblemSection() {
  return (
    <section className="py-20 sm:py-32 bg-[#FAF8F5]" id="problem">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            15 minutes. Every.{' '}
            <span className="italic text-primary">Single. Morning.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              className="group p-8 sm:p-10 bg-white/60 rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                <problem.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}