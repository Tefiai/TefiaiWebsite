import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { base44 } from '@/api/base44Client';

// VERIFIED: luxury dark closet, real clothes hanging, warm tones
// Source: unsplash.com/photos/a-closet-with-clothes-hanging-on-a-rail-tvZwlotgcJI
const HERO_IMG = 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=2400&q=92&auto=format&fit=crop';

export default function HeroSection() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, 90]);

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
    <section className="relative min-h-screen flex items-end overflow-hidden bg-[#1C1A17]">
      {/* Parallax + slow-zoom cinematic image */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet with warm light, real clothing hanging in neutral tones"
          className="w-full object-cover object-center"
          style={{ height: '115%', top: '-7.5%', position: 'absolute', width: '100%' }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 11, ease: 'easeOut' }}
        />
      </motion.div>

      {/* Multi-layer dark overlay for Apple-level text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

      {/* Content — anchored to bottom-left */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-14 pb-16 sm:pb-24">

        <motion.p
          className="text-[9px] sm:text-[10px] tracking-[0.55em] uppercase text-[#C4A882]/75 mb-5 sm:mb-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          Closet Intelligence
        </motion.p>

        <motion.h1
          className="font-serif text-[2.8rem] sm:text-[4.4rem] lg:text-[5.6rem] leading-[1.04] text-white tracking-tight"
          initial={{ opacity: 0, y: 52 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          You already have<br />
          the clothes.<br />
          <span className="italic text-white/38">So why does it<br className="sm:hidden" /> still feel hard?</span>
        </motion.h1>

        <motion.p
          className="mt-5 text-sm sm:text-base text-white/45 font-light max-w-[280px] sm:max-w-xs leading-relaxed"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          Getting dressed shouldn't feel like a decision.
        </motion.p>

        {/* Form */}
        <motion.div
          className="mt-7 w-full max-w-[280px] sm:max-w-xs"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <label htmlFor="hero-name" className="sr-only">Full name</label>
              <input
                id="hero-name"
                type="text" required
                placeholder="Full name"
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-4 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/18 text-sm text-white placeholder:text-white/32 focus:outline-none focus:border-[#C4A882]/60 focus:bg-white/13 transition-all duration-300 min-h-[44px]"
              />
              <label htmlFor="hero-email" className="sr-only">Email address</label>
              <input
                id="hero-email"
                type="email" required
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/18 text-sm text-white placeholder:text-white/32 focus:outline-none focus:border-[#C4A882]/60 focus:bg-white/13 transition-all duration-300 min-h-[44px]"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-3.5 rounded-lg bg-[#C4A882] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#8B6F5E] active:scale-[0.98] transition-all duration-300 disabled:opacity-40 min-h-[44px] mt-0.5"
              >
                {loading ? '·  ·  ·' : 'Join Early Access'}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-3">
              <p className="font-serif text-2xl text-white">You're in.</p>
              <p className="text-white/38 text-sm mt-1.5 font-light">We'll be in touch soon.</p>
            </motion.div>
          )}

          {/* Live counter */}
          <div className="mt-4 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882] animate-pulse flex-shrink-0" />
            <p className="text-[11px] text-white/32 tracking-wide">
              {count.toLocaleString()} {count === 1 ? 'person' : 'people'} already inside
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fade-out into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
    </section>
  );
}