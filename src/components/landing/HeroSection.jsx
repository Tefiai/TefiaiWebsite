import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

const HERO_IMAGE = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/93708aa6b_generated_b753a7f4.png';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({
      email,
      signup_section: 'hero',
    });
    setJoined(true);
    setLoading(false);
    setEmail('');
    toast.success("You're in! Welcome to the future of your closet.");
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 sm:pt-0 overflow-hidden" id="main-content">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Elegant walk-in closet with organized clothing in warm neutral tones, soft morning light"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E8]/95 via-[#F5F0E8]/80 to-[#F5F0E8]/40 sm:from-[#F5F0E8]/95 sm:via-[#F5F0E8]/70 sm:to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-16 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-primary mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Closet Intelligence
          </motion.p>

          <motion.h1
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-tight text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            You have a closet full of clothes.
            <span className="block mt-2 italic text-primary">So why is getting dressed so hard?</span>
          </motion.h1>

          <motion.p
            className="mt-6 sm:mt-8 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            AgentTefi is your AI closet intelligence — it knows your wardrobe better than you do, and tells you exactly what to wear, every single day.
          </motion.p>

          <motion.div
            className="mt-8 sm:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {!joined ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <label htmlFor="hero-email" className="sr-only">Email address</label>
                <input
                  id="hero-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 bg-white/80 backdrop-blur-sm border border-border rounded-full text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 bg-foreground text-background text-sm font-medium tracking-wide uppercase rounded-full hover:bg-primary transition-colors duration-300 disabled:opacity-60 min-w-[160px]"
                >
                  {loading ? 'Joining...' : 'Join the Waitlist'}
                </button>
              </form>
            ) : (
              <div className="px-6 py-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-accent/30 max-w-md">
                <p className="text-sm font-medium text-foreground">You're in! 🎉</p>
                <p className="text-sm text-muted-foreground mt-1">We'll be in touch soon. Welcome to the future of your closet.</p>
              </div>
            )}

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <p className="text-xs text-muted-foreground">No spam. Ever. Just your spot in line.</p>
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-1.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-5 h-5 rounded-full bg-primary/20 border-2 border-[#FAF8F5]" />
                  ))}
                </div>
                <p className="text-xs font-medium text-foreground">4,200+ already waiting</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}