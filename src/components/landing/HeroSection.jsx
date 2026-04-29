import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';

const HERO_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2400&q=95&fit=crop&crop=center';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(4200);

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(4200 + list.length)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ email, signup_section: 'hero' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero">
      <motion.img
        src={HERO_IMG}
        alt="Warm walk-in closet with organized clothing in neutral tones and soft morning light"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 9, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 text-center py-32">
        <motion.p
          className="text-[10px] tracking-[0.5em] uppercase text-[#C4A882] mb-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Closet Intelligence
        </motion.p>

        <motion.h1
          className="font-serif text-[2.6rem] sm:text-[3.8rem] lg:text-[4.8rem] leading-[1.08] text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          You have a closet full of clothes.{' '}
          <span className="italic text-white/70">So why is getting dressed so hard?</span>
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg text-white/65 font-light leading-relaxed max-w-xl mx-auto mb-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          AgentTefi is your AI closet intelligence — it knows your wardrobe better than you do, and tells you exactly what to wear, every single day.
        </motion.p>

        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="hero-email" className="sr-only">Email address</label>
              <input
                id="hero-email"
                type="email" required
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 bg-white/12 backdrop-blur-sm border border-white/25 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C4A882] text-sm min-h-[44px]"
                style={{ borderRadius: '2px' }}
              />
              <button
                type="submit" disabled={loading}
                className="px-8 py-4 bg-[#C4A882] text-white text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[#8B6F5E] transition-all duration-300 disabled:opacity-50 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#C4A882] focus:ring-offset-2 whitespace-nowrap"
                style={{ borderRadius: '2px' }}
              >
                {loading ? '· · ·' : 'Join the Waitlist'}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4 text-center">
              <p className="font-serif text-2xl text-white mb-1">You're in.</p>
              <p className="text-white/50 text-sm font-light">Welcome to the future of your closet. We'll be in touch soon.</p>
            </motion.div>
          )}

          <div className="mt-5 flex items-center justify-center gap-6 text-[11px] text-white/40">
            <span>🔒 No spam. Ever.</span>
            <span>{count.toLocaleString()}+ people already on the waitlist</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}