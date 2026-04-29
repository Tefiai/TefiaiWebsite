import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

// Real walk-in closet — organized but lived-in, neutral tones, morning light, no person
const HERO_IMG = 'https://images.unsplash.com/photo-1592781957373-5d7d0e25b6a8?w=2400&q=95&fit=crop&crop=center';

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

export default function HeroSection() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { lang } = useLang();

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
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background image — slow zoom */}
      <motion.img
        src={HERO_IMG}
        alt="Real closet, morning light"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 9, ease: 'easeOut' }}
      />

      {/* Gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: GRAIN, backgroundSize: '128px' }} />

      {/* ── LAYOUT: top / center / bottom ── */}
      <div className="relative z-10 flex flex-col min-h-screen w-full max-w-5xl mx-auto px-6 sm:px-14">

        {/* TOP — logo space (actual logo lives in Navbar, but we need padding clearance) */}
        <div className="h-20 sm:h-24 flex-shrink-0" />

        {/* CENTER — headline + subheadline */}
        <div className="flex-1 flex flex-col justify-center py-8">
          <motion.p
            className="text-[9px] tracking-[0.45em] uppercase text-[#A8874A]/80 mb-5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            {lang === 'en' ? 'Closet Intelligence' : 'Inteligencia de Clóset'}
          </motion.p>

          <motion.h1
            className="font-serif text-[2.4rem] sm:text-[3.8rem] lg:text-[5rem] leading-[1.06] text-white tracking-tight max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {lang === 'en' ? (
              <>You already have<br />the clothes.<br />
                <span className="text-white/40 italic">So why does it<br />still feel hard?</span>
              </>
            ) : (
              <>Ya tienes<br />la ropa.<br />
                <span className="text-white/40 italic">¿Por qué sigue<br />siendo difícil?</span>
              </>
            )}
          </motion.h1>

          <motion.p
            className="mt-6 text-sm sm:text-base text-white/45 font-light max-w-xs leading-relaxed"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
          >
            {lang === 'en'
              ? "Getting dressed shouldn't feel like a decision."
              : 'Vestirte no debería sentirse como una decisión.'}
          </motion.p>
        </div>

        {/* BOTTOM — form */}
        <motion.div
          className="pb-14 sm:pb-20 w-full max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.3 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text" required
                placeholder={lang === 'en' ? 'Full name' : 'Nombre completo'}
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-5 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A8874A]/70 focus:bg-white/14 transition-all duration-400"
              />
              <input
                type="email" required
                placeholder={lang === 'en' ? 'Email address' : 'Correo electrónico'}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A8874A]/70 focus:bg-white/14 transition-all duration-400"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-3.5 rounded-lg bg-[#A8874A] text-white text-[10px] tracking-[0.28em] uppercase font-medium hover:bg-[#96773c] transition-all duration-400 disabled:opacity-40 mt-0.5"
              >
                {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early Access' : 'Acceso anticipado')}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-3">
              <p className="font-serif text-2xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
              <p className="text-white/40 text-sm mt-2 font-light">{lang === 'en' ? "We'll be in touch." : 'Te contactaremos pronto.'}</p>
            </motion.div>
          )}

          {/* Counter */}
          <div className="mt-5 flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse flex-shrink-0" />
            <p className="text-[11px] text-white/35 tracking-wide">
              {lang === 'en'
                ? `${count.toLocaleString()} ${count === 1 ? 'person' : 'people'} already inside`
                : `${count.toLocaleString()} ${count === 1 ? 'persona' : 'personas'} ya están dentro`}
            </p>
          </div>
          <p className="mt-2 text-[9px] text-white/20 tracking-[0.2em] uppercase">
            {lang === 'en' ? 'No spam. Just early access.' : 'Sin spam. Solo acceso anticipado.'}
          </p>
        </motion.div>

      </div>
    </section>
  );
}