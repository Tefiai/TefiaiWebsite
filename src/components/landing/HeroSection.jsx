import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { base44 } from '@/api/base44Client';

// Luxury walk-in closet — warm light, real clothes, beige/cream tones
const HERO_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2400&q=95&fit=crop&crop=center';

export default function HeroSection() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, 80]);

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.full_name) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'hero' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Parallax image with slow zoom */}
      <motion.div
        className="absolute inset-0"
        style={{ y: imgY }}
      >
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet with warm morning light, real clothing in neutral tones"
          className="w-full h-full object-cover object-center"
          style={{ height: '115%', top: '-7.5%', position: 'absolute' }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 9, ease: 'easeOut' }}
        />
      </motion.div>

      {/* Layered dark overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Content — pinned to bottom */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-14 pb-16 sm:pb-28">
        <motion.p
          className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/80 mb-5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          Closet Intelligence
        </motion.p>

        <motion.h1
          className="font-serif text-[2.5rem] sm:text-[4rem] lg:text-[5.2rem] leading-[1.06] text-white tracking-tight max-w-2xl"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          You already have<br />the clothes.<br />
          <span className="text-white/40 italic">So why does it<br />still feel hard?</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-sm sm:text-base text-white/50 font-light max-w-xs leading-relaxed"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        >
          Getting dressed shouldn't feel like a decision.
        </motion.p>

        {/* Form */}
        <motion.div
          className="mt-8 w-full max-w-xs"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label htmlFor="hero-name" className="sr-only">Full name</label>
              <input
                id="hero-name"
                type="text" required
                placeholder="Full name"
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-5 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C4A882]/70 focus:bg-white/14 transition-all duration-400 min-h-[44px]"
              />
              <label htmlFor="hero-email" className="sr-only">Email address</label>
              <input
                id="hero-email"
                type="email" required
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C4A882]/70 focus:bg-white/14 transition-all duration-400 min-h-[44px]"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-3.5 rounded-lg bg-[#C4A882] text-white text-[10px] tracking-[0.28em] uppercase font-medium hover:bg-[#8B6F5E] transition-all duration-400 disabled:opacity-40 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#C4A882] focus:ring-offset-1"
              >
                {loading ? '·  ·  ·' : 'Join Early Access'}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <p className="font-serif text-2xl text-white">You're in.</p>
              <p className="text-white/40 text-sm mt-2 font-light">We'll be in touch soon.</p>
            </motion.div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C4A882] animate-pulse flex-shrink-0" />
            <p className="text-[11px] text-white/35 tracking-wide">
              {count.toLocaleString()} {count === 1 ? 'person' : 'people'} already inside
            </p>
          </div>
          <p className="mt-2 text-[9px] text-white/20 tracking-[0.2em] uppercase">
            No spam. Just early access.
          </p>
        </motion.div>
      </div>
    </section>
  );
}