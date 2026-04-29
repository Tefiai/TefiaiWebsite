import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

// Luxury walk-in closet, woman, soft morning light
const HERO_IMG = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=2400&q=95&fit=crop&crop=center';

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

  const fmtCount = (n) => n.toLocaleString();

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Cinematic image with slow zoom */}
      <motion.img
        src={HERO_IMG}
        alt="Morning closet moment"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
      />

      {/* Layered gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

      {/* Grain texture */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }} />

      {/* Watermark logo — very subtle */}
      <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-14 opacity-[0.06] pointer-events-none">
        <img
          src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/4f72cc94c_agenttefi_logo_4.png"
          alt=""
          className="w-28 sm:w-36 object-contain"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-14 pb-20 sm:pb-28">
        <motion.p
          className="text-[9px] tracking-[0.45em] uppercase text-[#A8874A]/80 mb-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.4 }}
        >
          {lang === 'en' ? 'Closet Intelligence' : 'Inteligencia de Clóset'}
        </motion.p>

        <motion.h1
          className="font-serif text-[2.8rem] sm:text-[4.2rem] lg:text-[5.5rem] leading-[1.04] text-white tracking-tight max-w-2xl"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You already have<br />the clothes.<br /><span className="text-white/40 font-serif italic">So why does it still<br />feel hard?</span></>
          ) : (
            <>Ya tienes<br />la ropa.<br /><span className="text-white/40 font-serif italic">¿Por qué sigue<br />siendo difícil?</span></>
          )}
        </motion.h1>

        <motion.p
          className="mt-7 text-sm sm:text-base text-white/45 font-light max-w-xs leading-relaxed"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          {lang === 'en' ? "Getting dressed shouldn't feel like a decision." : 'Vestirte no debería sentirse como una decisión.'}
        </motion.p>

        <motion.div
          className="mt-10 max-w-xs"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <input
                type="text" required
                placeholder={lang === 'en' ? 'Full name' : 'Nombre completo'}
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-5 py-4 bg-white/8 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#A8874A]/60 transition-all duration-500 tracking-wide"
              />
              <input
                type="email" required
                placeholder={lang === 'en' ? 'Email address' : 'Correo electrónico'}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-4 bg-white/8 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#A8874A]/60 transition-all duration-500 tracking-wide"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-4 bg-[#A8874A] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#96773c] transition-all duration-500 disabled:opacity-40 mt-1"
              >
                {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early Access' : 'Acceso anticipado')}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <p className="font-serif text-2xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
              <p className="text-white/40 text-sm mt-2 font-light">{lang === 'en' ? "We'll be in touch." : 'Te contactaremos pronto.'}</p>
            </motion.div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse" />
            <p className="text-[10px] text-white/35 tracking-wide">
              {lang === 'en'
                ? `${fmtCount(count)} ${count === 1 ? 'person' : 'people'} already inside`
                : `${fmtCount(count)} ${count === 1 ? 'persona' : 'personas'} ya están dentro`}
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