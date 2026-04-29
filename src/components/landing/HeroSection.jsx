import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

const HERO_IMG = 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=90&fit=crop&crop=center';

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
      <img src={HERO_IMG} alt="Morning closet moment" className="absolute inset-0 w-full h-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-14 pb-16 sm:pb-24">
        <motion.h1
          className="font-serif text-[2.6rem] sm:text-[4rem] lg:text-[5rem] leading-[1.06] text-white tracking-tight max-w-2xl"
          initial={{ opacity: 0, y: 56 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>You already have the clothes.<br /><span className="text-white/55">So why does it still feel hard?</span></>
          ) : (
            <>Ya tienes la ropa.<br /><span className="text-white/55">¿Por qué sigue siendo difícil?</span></>
          )}
        </motion.h1>

        <motion.p
          className="mt-5 text-base sm:text-lg text-white/50 font-light max-w-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          {lang === 'en' ? "Getting dressed shouldn't feel like a decision." : 'Vestirte no debería sentirse como una decisión.'}
        </motion.p>

        <motion.div
          className="mt-10 max-w-sm"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text" required
                placeholder={lang === 'en' ? 'Full name' : 'Nombre completo'}
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors"
              />
              <input
                type="email" required
                placeholder={lang === 'en' ? 'Email address' : 'Correo electrónico'}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors"
              />
              <button
                type="submit" disabled={loading}
                className="w-full py-3.5 bg-white text-[#1C1A17] text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white/90 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Acceso anticipado')}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="font-serif text-xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
              <p className="text-white/45 text-sm mt-2 font-light">{lang === 'en' ? "We'll be in touch." : 'Te contactaremos pronto.'}</p>
            </motion.div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse" />
            <p className="text-[11px] text-white/40">
              {lang === 'en'
                ? `${fmtCount(count)} ${count === 1 ? 'person' : 'people'} already inside`
                : `${fmtCount(count)} ${count === 1 ? 'persona' : 'personas'} ya están dentro`}
            </p>
          </div>
          <p className="mt-2 text-[10px] text-white/25 tracking-wide">
            {lang === 'en' ? 'No spam. Just early access.' : 'Sin spam. Solo acceso anticipado.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}