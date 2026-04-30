import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Lock } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fb6e1f46e_generated_image.png';

export default function HeroSection() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, 60]);

  useEffect(() => {
    base44.entities.WaitlistSignup.list()
      .then(list => setCount(list.length))
      .catch(() => {});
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
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#1C1A17]">

      {/* ── NAV ── */}
      <nav className="relative z-30 flex items-center justify-between px-6 sm:px-12 py-6">
        <div className="flex items-center gap-2.5">
          <svg width="18" height="16" viewBox="0 0 20 18" fill="none">
            <path d="M10 4.5V3C10 1.9 10.9 1 12 1s2 .9 2 2" stroke="#C4A882" strokeWidth="1.4" strokeLinecap="round"/>
            <path d="M10 4.5L1.5 13.5A1.5 1.5 0 002.7 16h14.6a1.5 1.5 0 001.2-2.4L10 4.5z" stroke="#C4A882" strokeWidth="1.4" strokeLinejoin="round"/>
          </svg>
          <span className="font-serif text-[1.15rem] text-white tracking-wide">
            Agent<span className="text-[#C4A882]">Tefi</span>
          </span>
        </div>
        <a
          href="#waitlist"
          className="text-[10px] tracking-[0.18em] uppercase font-medium px-5 py-2.5 rounded-full border border-white/25 text-white/80 hover:bg-white hover:text-[#2C1A0E] transition-all duration-400"
        >
          Join Waitlist
        </a>
      </nav>

      {/* ── HERO IMAGE with parallax ── */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet — warm organized wardrobe"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ y: imgY }}
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: 'easeOut' }}
        />
        {/* Deep gradient for text legibility */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(20,15,10,0.35) 0%, rgba(20,15,10,0.55) 35%, rgba(10,8,5,0.82) 75%, rgba(10,8,5,0.97) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(10,8,5,0.45) 0%, transparent 60%)'
        }} />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-16 sm:pb-24 px-6 sm:px-12 max-w-4xl">

        <motion.p
          className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/70 mb-5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          Closet Intelligence
        </motion.p>

        <motion.h1
          className="font-serif text-[2.6rem] sm:text-[4rem] lg:text-[5rem] leading-[1.06] text-white mb-5"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          You already have<br />
          the clothes.<br />
          <span className="italic text-white/40">So why does it<br className="sm:hidden" /> still feel hard?</span>
        </motion.h1>

        <motion.p
          className="text-white/50 text-sm sm:text-base font-light max-w-xs mb-8 leading-relaxed"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Getting dressed shouldn't feel like a decision.
        </motion.p>

        {/* ── FORM ── */}
        <motion.div
          id="waitlist"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="w-full max-w-sm"
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <input
                type="text" required
                placeholder="Full name"
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/16 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C4A882]/60 focus:bg-white/14 transition-all duration-300 min-h-[48px]"
              />
              <input
                type="email" required
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/16 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C4A882]/60 focus:bg-white/14 transition-all duration-300 min-h-[48px]"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-3.5 rounded-xl text-[10px] tracking-[0.25em] uppercase font-semibold text-white transition-all duration-300 disabled:opacity-40 active:scale-[0.98] min-h-[48px]"
                style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
              >
                {loading ? '· · ·' : 'Join Early Access'}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <p className="font-serif text-2xl text-white mb-1.5">You're in.</p>
              <p className="text-white/40 text-sm font-light">Welcome to the future of your closet.</p>
            </motion.div>
          )}
          <div className="mt-3.5 flex items-center gap-2">
            <Lock className="w-3 h-3 text-white/30 flex-shrink-0" />
            <p className="text-[10px] text-white/30 tracking-wide">
              {count === 0 ? 'Be the first inside' : `${count.toLocaleString()} ${count === 1 ? 'person' : 'people'} already inside`}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
    </section>
  );
}