import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="py-20 sm:py-32 bg-background" id="demo">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionLabel>See It In Action</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            Watch what happens when your closet{' '}
            <span className="italic text-primary">gets smart.</span>
          </h2>
        </div>

        <motion.div
          className="relative max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden bg-secondary border border-border/50"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated journey illustration */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 px-8">
              {/* Step 1 */}
              <motion.div
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-3">
                  <span className="text-2xl">😩</span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">Overwhelmed</p>
              </motion.div>

              <motion.div
                className="hidden sm:block w-12 h-[1px] bg-border"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              />

              {/* Step 2 */}
              <motion.div
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3">
                  <span className="text-2xl">📱</span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">AI Recommends</p>
              </motion.div>

              <motion.div
                className="hidden sm:block w-12 h-[1px] bg-border"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              />

              {/* Step 3 */}
              <motion.div
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <span className="text-2xl">✨</span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">Confident & Ready</p>
              </motion.div>
            </div>
          </div>

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-end justify-center pb-8">
            <button
              className="flex items-center gap-2 px-5 py-2.5 bg-foreground/80 text-background rounded-full text-sm font-medium hover:bg-foreground transition-colors"
              aria-label="Play demo video (coming soon)"
            >
              <Play className="w-4 h-4" fill="currentColor" />
              Coming Soon
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}