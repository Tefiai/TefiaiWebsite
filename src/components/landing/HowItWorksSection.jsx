import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

const steps = [
  {
    number: '01',
    title: 'Scan Your Closet',
    description: 'Take photos of your clothes. Our AI instantly identifies, tags, and organizes every piece you own.'
  },
  {
    number: '02',
    title: 'Tell It Your Life',
    description: 'Connect your calendar, set your preferences, and let AgentTefi understand how you live and dress.'
  },
  {
    number: '03',
    title: 'Get Dressed with Confidence',
    description: 'Every morning, get a perfectly curated outfit picked from your own wardrobe. No guessing, no stress.'
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-32 bg-[#FAF8F5]" id="how-it-works">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            From chaos to clarity{' '}
            <span className="italic text-primary">in 3 steps.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="relative text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-background font-serif text-lg font-medium mb-6">
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[calc(100%-20%)] h-[1px] bg-border" />
              )}
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}