import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Lock } from 'lucide-react';

// AI-generated luxury closet hero image — warm ivory, woman in robe, organized wardrobe
const HERO_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fb6e1f46e_generated_image.png';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(4200);

  useEffect(() => {
    base44.entities.WaitlistSignup.list()
      .then(list => setCount(4200 + list.length))
      .catch(() => {});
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

  const formatCount = (n) => n.toLocaleString();

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: '#F5EFE6' }}>

      {/* ── NAVBAR ── */}
      <nav className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-5">
        <div className="flex items-center gap-2">
          {/* Hanger icon */}
          <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 4.5V3C10 1.9 10.9 1 12 1s2 .9 2 2" stroke="#6B4F3A" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M10 4.5L1.5 13.5A1.5 1.5 0 002.7 16h14.6a1.5 1.5 0 001.2-2.4L10 4.5z" stroke="#6B4F3A" strokeWidth="1.5" strokeLinejoin="round"/>
          </svg>
          <span className="font-serif text-xl text-[#3D2B1F] tracking-wide">
            Agent<span style={{ color: '#C4A882' }}>Tefi</span>
          </span>
        </div>
        <a
          href="#waitlist-form"
          className="px-5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase rounded-full border border-[#C4A882]/60 text-[#6B4F3A] hover:bg-[#C4A882] hover:text-white hover:border-[#C4A882] transition-all duration-300"
        >
          Join Waitlist
        </a>
      </nav>

      {/* ── HERO IMAGE fills remaining space ── */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[80vh]">

        {/* Background image */}
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet — warm organized wardrobe with natural light"
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
        />

        {/* Warm overlay — lighter than current to match reference */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.38) 40%, rgba(0,0,0,0.72) 100%)',
          }}
        />
        {/* Extra warm tint */}
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(90, 55, 20, 0.12)' }}
        />

        {/* ── CENTER CONTENT ── */}
        <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-10 pb-16 sm:pb-24 w-full max-w-3xl mx-auto">

          <motion.h1
            className="font-serif text-[2.4rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.1] text-white mb-4 drop-shadow-sm"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            You have a closet full of clothes.<br />
            <span>So why is getting dressed so hard?</span>
          </motion.h1>

          <motion.p
            className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-sm"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.25)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            AgentTefi is your AI closet intelligence — it knows your wardrobe better than you do.
          </motion.p>

          {/* ── EMAIL FORM ── */}
          <motion.div
            id="waitlist-form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="w-full max-w-md"
          >
            {!joined ? (
              <>
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2 sm:gap-0 w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="flex-1 px-5 py-3.5 text-sm text-[#2C1A0E] placeholder:text-[#9B8A7A] bg-white/95 focus:outline-none focus:ring-2 focus:ring-[#C4A882]/60 min-h-[50px]"
                    style={{ borderRadius: '50px 0 0 50px' }}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-white transition-all duration-300 disabled:opacity-50 min-h-[50px] whitespace-nowrap"
                    style={{
                      background: 'linear-gradient(135deg, #A0754A 0%, #7A4F2E 100%)',
                      borderRadius: '0 50px 50px 0',
                    }}
                  >
                    {loading ? '···' : 'Join the Waitlist'}
                  </button>
                </form>
                {/* Sub-line */}
                <div className="flex items-center justify-center gap-2 mt-3">
                  <Lock className="w-3 h-3 text-white/55" />
                  <p className="text-[11px] text-white/60 tracking-wide">
                    No spam. Ever. · {formatCount(count)}+ people already waiting
                  </p>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-8 py-6"
              >
                <p className="font-serif text-2xl text-white mb-1">You're in. ✓</p>
                <p className="text-white/65 text-sm">Welcome to the future of your closet.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}