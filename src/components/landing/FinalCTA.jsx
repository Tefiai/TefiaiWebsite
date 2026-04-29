import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

// Person leaving home — simple outfit, natural light, relaxed confidence (NOT editorial)
const FINAL_IMG = 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=2000&q=92&fit=crop&crop=top';

export default function FinalCTA() {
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
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'final_cta' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  const fmtCount = (n) => n.toLocaleString();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" id="waitlist">
      <motion.img
        src={FINAL_IMG}
        alt="Confident and ready"
        className="absolute inset-0 w-full h-full object-cover object-top"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.035]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '128px',
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[9px] tracking-[0.45em] uppercase text-[#A8874A]/70 mb-8">
            {lang === 'en' ? 'Join the waitlist' : 'Únete a la lista'}
          </p>
          <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-lg">
            {lang === 'en' ? (
              <>You don't need<br />more clothes.<br /><span className="text-white/40 italic">You need clarity.</span></>
            ) : (
              <>No necesitas<br />más ropa.<br /><span className="text-white/40 italic">Necesitas claridad.</span></>
            )}
          </p>

          <div className="mt-12 max-w-xs">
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
                  {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early Access' : 'Únete antes')}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
                <p className="font-serif text-2xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
                <p className="text-white/40 text-sm mt-2 font-light">{lang === 'en' ? "We'll be in touch soon." : 'Te contactaremos pronto.'}</p>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}