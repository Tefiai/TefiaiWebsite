import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Lock, CheckCircle2 } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fb6e1f46e_generated_image.png';

const headlineWords = ['You', 'already', 'have', 'the', 'clothes.'];

function AnimatedCounter({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (value === 0) return;
    let start = 0;
    const step = Math.ceil(value / 20);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(start);
    }, 30);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{display.toLocaleString()}</span>;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function HeroSection() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();

  // Disable parallax on mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const imgY = useTransform(scrollY, [0, 600], [0, isMobile ? 0 : 50]);

  useEffect(() => {
    base44.entities.WaitlistSignup.list()
      .then(list => setCount(list.length))
      .catch(() => {});
  }, []);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = 'Please enter your name';
    if (!isValidEmail(form.email)) e.email = 'Please enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'hero' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#1C1A17]">

      {/* ── HERO IMAGE ── */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ y: imgY }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
        />

        {/* Gradients */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(20,15,10,0.3) 0%, rgba(20,15,10,0.5) 35%, rgba(10,8,5,0.82) 75%, rgba(10,8,5,0.97) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(10,8,5,0.5) 0%, transparent 65%)'
        }} />

        {/* Cinematic light sweep */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(115deg, transparent 20%, rgba(196,168,130,0.06) 45%, rgba(196,168,130,0.13) 50%, rgba(196,168,130,0.06) 55%, transparent 80%)',
          }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity, repeatDelay: 7 }}
        />

        {/* Vignette breathe */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,8,5,0.4) 100%)' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-16 sm:pb-24 px-6 sm:px-12 max-w-4xl pt-24">

        <motion.p
          className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/70 mb-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          Closet Intelligence
        </motion.p>

        {/* Staggered headline */}
        <h1 className="font-serif text-[2.6rem] sm:text-[4rem] lg:text-[5rem] leading-[1.06] text-white mb-3">
          <span className="block overflow-hidden">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.08 }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="block italic text-white/40 mt-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
          >
            So why does it still feel hard?
          </motion.span>
        </h1>

        <motion.p
          className="text-white/50 text-sm sm:text-base font-light max-w-xs mb-8 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          Getting dressed shouldn't feel like a decision.
        </motion.p>

        {/* ── FORM ── */}
        <motion.div
          id="waitlist"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="w-full max-w-sm"
        >
          <AnimatePresence mode="wait">
            {!joined ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-2.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Name field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    placeholder="Full name"
                    value={form.full_name}
                    onChange={e => handleChange('full_name', e.target.value)}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/14 transition-all duration-300 min-h-[48px] ${
                      errors.full_name ? 'border-red-400/60 focus:border-red-400' : 'border-white/16 focus:border-[#C4A882]/60'
                    }`}
                    style={{ boxShadow: errors.full_name ? 'none' : undefined }}
                  />
                  {errors.full_name && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="text-red-400/80 text-[10px] px-1">{errors.full_name}</motion.p>
                  )}
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/14 transition-all duration-300 min-h-[48px] ${
                      errors.email ? 'border-red-400/60 focus:border-red-400' : 'border-white/16 focus:border-[#C4A882]/60'
                    }`}
                  />
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="text-red-400/80 text-[10px] px-1">{errors.email}</motion.p>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ translateY: -2, background: 'linear-gradient(135deg, #C4A882 0%, #8B6F5E 100%)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl text-[10px] tracking-[0.25em] uppercase font-semibold text-white transition-colors duration-200 disabled:opacity-50 min-h-[48px]"
                  style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>· · ·</motion.span>
                    </span>
                  ) : 'Join Early Access'}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="py-4 flex flex-col gap-2"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C4A882]" />
                  <p className="font-serif text-2xl text-white">You're in.</p>
                </div>
                <p className="text-white/40 text-sm font-light">Welcome to the future of your closet.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Counter */}
          <div className="mt-3.5 flex items-center gap-2">
            <Lock className="w-3 h-3 text-white/30 flex-shrink-0" />
            <p className="text-[10px] text-white/30 tracking-wide">
              {count === 0
                ? 'Be the first inside'
                : <><AnimatedCounter value={count} /> {count === 1 ? 'person' : 'people'} already inside</>
              }
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
    </section>
  );
}