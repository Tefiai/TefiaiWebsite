import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { Camera, Sun, Palette, MapPin } from 'lucide-react';

const APP_MOCKUP = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/cb6d6b827_generated_f34aa0fd.png';

const features = [
  {
    icon: Camera,
    title: 'Instant Wardrobe Scan',
    description: 'Snap a photo. AI identifies, tags, and catalogs every item.'
  },
  {
    icon: Sun,
    title: 'Daily Outfit Intelligence',
    description: 'Weather + calendar + mood = the right outfit every morning.'
  },
  {
    icon: Palette,
    title: 'Color Analysis',
    description: 'AI helps you understand which colors make you glow.'
  },
  {
    icon: MapPin,
    title: 'Smart Packing',
    description: "Tell it where you're going. Get a packing list instantly."
  }
];

export default function SolutionSection() {
  return (
    <section className="py-20 sm:py-32 bg-background" id="solution">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <SectionLabel>The Solution</SectionLabel>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight">
              Meet your AI stylist.{' '}
              <span className="italic text-primary">It lives in your closet.</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-lg">
              AgentTefi digitizes your wardrobe, learns your style, reads your calendar and the weather, and tells you exactly what to wear — for every moment of your life.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex-shrink-0 flex items-center justify-center">
                    <feat.icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{feat.title}</h4>
                    <p className="text-xs leading-relaxed text-muted-foreground mt-1">{feat.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-64 sm:w-72">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-foreground/10">
                <img
                  src={APP_MOCKUP}
                  alt="AgentTefi app showing an AI-recommended outfit with weather and calendar integration"
                  className="w-full"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -right-4 top-1/4 bg-white rounded-xl shadow-xl px-4 py-3 border border-border/50">
                <p className="text-xs font-medium text-foreground">Today's Pick</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">68°F · Client Meeting</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}