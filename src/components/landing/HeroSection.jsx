import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

const HERO_IMG = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1800&q=85&fit=crop';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const { lang } = useLang();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ email, signup_section: 'hero' });
    setJoined(true);
    setLoading(false);
    setEmail('');
  };

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Full-screen background */}
      <img
        src={HERO_IMG}
        alt="Morning closet moment"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark gradient overlay — bottom heavy for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 sm:px-14 pb-20 sm:pb-28">
        <motion.h1
          className="font-serif text-[2.8rem] sm:text-[4rem] lg:text-[5.2rem] leading-[1.06] text-white tracking-tight max-w-3xl"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You already have everything.<br /><span className="text-white/60">So why does it still feel hard?</span></>
          ) : (
            <>Ya tienes todo.<br /><span className="text-white/60">¿Por qué sigue siendo difícil?</span></>
          )}
        </motion.h1>

        <motion.p
          className="mt-6 text-base sm:text-lg text-white/60 font-light max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          {lang === 'en'
            ? 'Getting dressed shouldn\'t feel like a decision.'
            : 'Vestirte no debería sentirse como una decisión.'}
        </motion.p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                required
                placeholder={lang === 'en' ? 'Your email' : 'Tu correo'}
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-7 py-3.5 bg-white text-[#1C1A17] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
              >
                {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Acceso anticipado')}
              </button>
            </form>
          ) : (
            <motion.p className="text-white/60 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {lang === 'en' ? "You're in. We'll be in touch." : 'Ya estás dentro. Te contactaremos.'}
            </motion.p>
          )}
        </motion.div>

        {/* Brand */}
        <motion.div
          className="mt-14 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
        >
          <div className="w-6 h-[1px] bg-white/30" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/35">AgentTefi</span>
        </motion.div>
      </div>
    </section>
  );
}